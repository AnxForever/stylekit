"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useUser } from "@/lib/auth/use-user";
import type { Kit, KitItem, KitItemType } from "./types";
import {
  kitItemKey,
  makeKit,
  moveKitItemToFront,
  normalizeKitItems,
  resolveActiveKitId,
  sanitizeKitName,
  MAX_KITS,
} from "./storage";
import { useKitCollection } from "./use-kit-collection";

interface KitContextType {
  /** Items of the active kit. */
  items: KitItem[];
  count: number;
  kits: Kit[];
  activeKitId: string;
  activeKitName: string;
  maxKits: number;
  addItem: (type: KitItemType, slug: string) => void;
  removeItem: (type: KitItemType, slug: string) => void;
  toggleItem: (type: KitItemType, slug: string) => void;
  hasItem: (type: KitItemType, slug: string) => boolean;
  updateNote: (type: KitItemType, slug: string, note: string) => void;
  makePrimary: (type: KitItemType, slug: string) => void;
  clearKit: () => void;
  // Multi-kit management
  createKit: (name?: string) => void;
  renameKit: (id: string, name: string) => void;
  deleteKit: (id: string) => void;
  switchKit: (id: string) => void;
  /** True while the initial cloud sync is in flight (signed-in users). */
  syncing: boolean;
}

const KitContext = createContext<KitContextType | null>(null);

function nextKitTimestamp(kit: Kit): string {
  const previous = Date.parse(kit.updatedAt);
  return new Date(Math.max(Date.now(), Number.isFinite(previous) ? previous + 1 : 0)).toISOString();
}

export function KitProvider({ children }: { children: ReactNode }) {
  const { user, loading } = useUser();
  const userId = user?.id ?? null;
  const { collection, syncing, update } = useKitCollection(userId, loading);
  const { kits, activeKitId } = collection;
  const activeKit = kits.find((kit) => kit.id === activeKitId);
  const items = useMemo(() => activeKit?.items ?? [], [activeKit]);

  const updateActiveItems = useCallback((transform: (items: KitItem[]) => KitItem[]) => {
    update((current) => ({
      ...current,
      kits: current.kits.map((kit) => kit.id === current.activeKitId
        ? { ...kit, items: transform(kit.items), updatedAt: nextKitTimestamp(kit) }
        : kit),
    }));
  }, [update]);

  const addItem = useCallback((type: KitItemType, slug: string) => {
    updateActiveItems((previous) => normalizeKitItems([
      ...previous,
      { type, slug, addedAt: new Date().toISOString() },
    ]));
  }, [updateActiveItems]);

  const removeItem = useCallback((type: KitItemType, slug: string) => {
    updateActiveItems((previous) => previous.filter(
      (item) => item.type !== type || item.slug !== slug,
    ));
  }, [updateActiveItems]);

  const hasItem = useCallback((type: KitItemType, slug: string) => (
    items.some((item) => item.type === type && item.slug === slug)
  ), [items]);

  const toggleItem = useCallback((type: KitItemType, slug: string) => {
    const key = kitItemKey({ type, slug });
    updateActiveItems((previous) => previous.some((item) => kitItemKey(item) === key)
      ? previous.filter((item) => kitItemKey(item) !== key)
      : normalizeKitItems([...previous, { type, slug, addedAt: new Date().toISOString() }]));
  }, [updateActiveItems]);

  const updateNote = useCallback((type: KitItemType, slug: string, note: string) => {
    updateActiveItems((previous) => previous.map((item) => (
      item.type === type && item.slug === slug
        ? { ...item, note: note.trim() ? note.slice(0, 500) : undefined }
        : item
    )));
  }, [updateActiveItems]);

  const makePrimary = useCallback((type: KitItemType, slug: string) => {
    updateActiveItems((previous) => moveKitItemToFront(previous, type, slug));
  }, [updateActiveItems]);

  const clearKit = useCallback(() => updateActiveItems(() => []), [updateActiveItems]);

  const createKit = useCallback((name?: string) => {
    update((current) => {
      if (current.kits.length >= MAX_KITS) return current;
      const kit = makeKit(name ?? `Kit ${current.kits.length + 1}`);
      return { ...current, kits: [...current.kits, kit], activeKitId: kit.id };
    });
  }, [update]);

  const renameKit = useCallback((id: string, name: string) => {
    update((current) => ({
      ...current,
      kits: current.kits.map((kit) => kit.id === id
        ? { ...kit, name: sanitizeKitName(name), updatedAt: nextKitTimestamp(kit) }
        : kit),
    }));
  }, [update]);

  const deleteKit = useCallback((id: string) => {
    update((current) => {
      const target = current.kits.find((kit) => kit.id === id);
      if (!target) return current;
      if (current.kits.length === 1) {
        return { ...current, kits: [{ ...target, items: [], updatedAt: nextKitTimestamp(target) }] };
      }
      const kits = current.kits.filter((kit) => kit.id !== id);
      return {
        kits,
        activeKitId: resolveActiveKitId(kits, current.activeKitId),
        deletedKitIds: userId ? [...current.deletedKitIds, id] : [],
      };
    });
  }, [update, userId]);

  const switchKit = useCallback((id: string) => {
    update((current) => current.activeKitId !== id && current.kits.some((kit) => kit.id === id)
      ? { ...current, activeKitId: id }
      : current);
  }, [update]);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      kits,
      activeKitId: activeKit?.id ?? "",
      activeKitName: activeKit?.name ?? "",
      maxKits: MAX_KITS,
      addItem,
      removeItem,
      toggleItem,
      hasItem,
      updateNote,
      makePrimary,
      clearKit,
      createKit,
      renameKit,
      deleteKit,
      switchKit,
      syncing,
    }),
    [
      items,
      kits,
      activeKit,
      addItem,
      removeItem,
      toggleItem,
      hasItem,
      updateNote,
      makePrimary,
      clearKit,
      createKit,
      renameKit,
      deleteKit,
      switchKit,
      syncing,
    ]
  );

  return <KitContext.Provider value={value}>{children}</KitContext.Provider>;
}

export function useKit(): KitContextType {
  const context = useContext(KitContext);
  if (!context) {
    throw new Error("useKit must be used within KitProvider");
  }
  return context;
}
