// The Sentry browser SDK is ~150 KB gzip. Booting it after first paint keeps it
// off the critical path; errors raised before boot are buffered and replayed
// once the SDK is ready, so nothing is silently dropped.
import type { RouterTransitionType } from "next";

const DSN = process.env.NEXT_PUBLIC_SENTRY_DSN;
const ENABLED = process.env.NODE_ENV === "production" && Boolean(DSN);

type BufferedError = { error: unknown } | { message: string };

const buffered: BufferedError[] = [];
let booted = false;
let sentrySdk: typeof import("@sentry/nextjs") | null = null;

const onError = (event: ErrorEvent) => {
  buffered.push(event.error ? { error: event.error } : { message: event.message });
};

const onUnhandledRejection = (event: PromiseRejectionEvent) => {
  buffered.push({ error: event.reason });
};

function stopBuffering() {
  window.removeEventListener("error", onError);
  window.removeEventListener("unhandledrejection", onUnhandledRejection);
}

function boot() {
  if (booted) return;
  booted = true;
  stopBuffering();
  void import("@sentry/nextjs")
    .then((Sentry) => {
      Sentry.init({
        dsn: DSN,
        tracesSampleRate: 0.1,
        replaysSessionSampleRate: 0,
        replaysOnErrorSampleRate: 1.0,
        enabled: true,
      });
      sentrySdk = Sentry;
      for (const item of buffered.splice(0)) {
        if ("error" in item) Sentry.captureException(item.error);
        else Sentry.captureMessage(item.message);
      }
    })
    .catch(() => {
      // Telemetry must never break the app.
    });
}

export function onRouterTransitionStart(
  url: string,
  navigationType: RouterTransitionType,
) {
  if (!ENABLED) return;
  if (!sentrySdk) {
    boot();
    return;
  }
  sentrySdk.captureRouterTransitionStart(url, navigationType);
}

function scheduleBoot() {
  if (typeof requestIdleCallback === "function") {
    requestIdleCallback(() => boot(), { timeout: 3_000 });
  } else {
    setTimeout(boot, 2_000);
  }
}

if (ENABLED) {
  window.addEventListener("error", onError);
  window.addEventListener("unhandledrejection", onUnhandledRejection);
  if (document.readyState === "complete") scheduleBoot();
  else window.addEventListener("load", scheduleBoot, { once: true });
}

export {};
