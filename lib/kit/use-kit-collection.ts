"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadAuthClient } from "@/lib/auth/browser-client-loader";
import { mergeKitCollections } from "./merge";
import {
  isKitId,
  makeKit,
  normalizeKits,
  readAccountKitCollection,
  readKitCollection,
  resolveActiveKitId,
  writeAccountKitCollection,
  writeKitCollection,
} from "./storage";
import { KIT_DELETE_BATCH_SIZE, KIT_SYNC_USER_HEADER, type Kit, type KitCollection } from "./types";

interface KitScope {
  userId: string | null;
  collection: KitCollection;
  fallbackKit: Kit;
  controller: AbortController;
  timer?: number;
  syncing: boolean;
  retries: number;
}

const SYNC_DELAY_MS = 1200;
const MAX_SYNC_RETRIES = 3;
const EMPTY_COLLECTION: KitCollection = { kits: [], activeKitId: "", deletedKitIds: [] };

function visibleCollection(scope: KitScope): KitCollection {
  return scope.collection.kits.length > 0 ? scope.collection : {
    ...scope.collection,
    kits: [scope.fallbackKit],
    activeKitId: scope.fallbackKit.id,
  };
}

async function uploadCollection(userId: string, collection: KitCollection, signal: AbortSignal) {
  const headers = new Headers({
    "Content-Type": "application/json",
    [KIT_SYNC_USER_HEADER]: userId,
  });
  const client = await loadAuthClient();
  if (client) {
    const { data: { session } } = await client.auth.getSession();
    if (session?.access_token) headers.set("Authorization", `Bearer ${session.access_token}`);
  }
  signal.throwIfAborted();
  return fetch("/api/kits", {
    method: "PUT",
    headers,
    signal,
    body: JSON.stringify(collection),
  });
}

export function useKitCollection(userId: string | null, loading: boolean) {
  const scopeRef = useRef<KitScope | null>(null);
  const [view, setView] = useState<{
    userId: string | null;
    collection: KitCollection;
    syncing: boolean;
  } | null>(null);

  const showScope = useCallback((scope: KitScope) => {
    setView({
      userId: scope.userId,
      collection: visibleCollection(scope),
      syncing: scope.syncing,
    });
  }, []);

  const persistScope = useCallback((scope: KitScope) => {
    if (scope.userId) {
      writeAccountKitCollection(scope.userId, scope.collection);
    } else {
      writeKitCollection(scope.collection.kits, scope.collection.activeKitId);
    }
    showScope(scope);
  }, [showScope]);

  const scheduleSync = useCallback(function schedule(scope: KitScope, delay = SYNC_DELAY_MS) {
    const { userId, controller } = scope;
    if (!userId || scope.syncing || controller.signal.aborted) return;
    window.clearTimeout(scope.timer);
    scope.timer = window.setTimeout(async () => {
      scope.syncing = true;
      showScope(scope);
      const sent = scope.collection;
      const sentDeletions = sent.deletedKitIds.slice(0, KIT_DELETE_BATCH_SIZE);
      let editedDuringRequest = false;
      let sendRemainingDeletions = false;
      let appliedResponse = false;
      let retryable = false;
      try {
        const response = await uploadCollection(userId, {
          ...sent,
          deletedKitIds: sentDeletions,
        }, controller.signal);
        if (!response.ok) {
          retryable = response.status === 409 || response.status >= 500;
          return;
        }
        const result = await response.json();
        if (controller.signal.aborted || result.success !== true || result.persisted !== true
          || !Array.isArray(result.kits) || !Array.isArray(result.deletedKitIds)) return;

        const current = scope.collection;
        editedDuringRequest = current !== sent;
        const deletionIds = current.deletedKitIds.filter((id) => !sentDeletions.includes(id));
        const excluded = [...deletionIds, ...result.deletedKitIds.filter(isKitId)];
        const editedKits = current.kits.filter((kit) => !sent.kits.includes(kit));
        const remote = normalizeKits(result.kits).filter(
          (kit) => !editedKits.some((edited) => edited.id === kit.id),
        );
        const kits = mergeKitCollections(editedKits, remote, excluded);
        const preferred = current.activeKitId !== sent.activeKitId
          ? current.activeKitId
          : result.activeKitId;
        scope.collection = { kits, activeKitId: resolveActiveKitId(kits, preferred), deletedKitIds: deletionIds };
        sendRemainingDeletions = deletionIds.length > 0;
        appliedResponse = true;
        scope.retries = 0;
        persistScope(scope);
      } catch {
        retryable = true;
      } finally {
        scope.syncing = false;
        if (!controller.signal.aborted) {
          showScope(scope);
          const needToSendAgain = appliedResponse
            ? editedDuringRequest || sendRemainingDeletions
            : scope.collection !== sent;
          if (needToSendAgain) {
            schedule(scope);
          } else if (retryable && scope.retries < MAX_SYNC_RETRIES) {
            const delay = SYNC_DELAY_MS * 2 ** scope.retries;
            scope.retries += 1;
            schedule(scope, delay);
          }
        }
      }
    }, delay);
  }, [persistScope, showScope]);

  useEffect(() => {
    if (loading) return;
    let scope: KitScope | undefined;
    const hydrate = window.setTimeout(() => {
      scope = {
        userId,
        collection: userId ? readAccountKitCollection(userId) : { ...readKitCollection(), deletedKitIds: [] },
        fallbackKit: makeKit("My kit"),
        controller: new AbortController(),
        syncing: false,
        retries: 0,
      };
      scopeRef.current = scope;
      if (userId) showScope(scope);
      else persistScope(scope);
      scheduleSync(scope, 0);
    }, 0);
    const syncOnReconnect = () => {
      if (!scope) return;
      scope.retries = 0;
      scheduleSync(scope, 0);
    };
    window.addEventListener("online", syncOnReconnect);
    return () => {
      window.removeEventListener("online", syncOnReconnect);
      window.clearTimeout(hydrate);
      if (scope) {
        scope.controller.abort();
        window.clearTimeout(scope.timer);
        scopeRef.current = null;
      }
    };
  }, [userId, loading, persistScope, scheduleSync, showScope]);

  const update = useCallback((transform: (collection: KitCollection) => KitCollection) => {
    const scope = scopeRef.current;
    if (loading || !scope || scope.userId !== userId || scope.controller.signal.aborted) return;
    const current = visibleCollection(scope);
    const next = transform(current);
    if (next === current) return;
    scope.collection = next;
    scope.retries = 0;
    persistScope(scope);
    scheduleSync(scope);
  }, [userId, loading, persistScope, scheduleSync]);

  const current = !loading && view?.userId === userId ? view : null;
  return { collection: current?.collection ?? EMPTY_COLLECTION, syncing: current?.syncing ?? false, update };
}
