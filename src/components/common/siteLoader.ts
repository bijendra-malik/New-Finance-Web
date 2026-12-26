type Listener = () => void;

export const HERO_VIDEO_HOLD_ID = "hero-video";

const MIN_SHOW_MS = 2000;
const startedAt = Date.now();

const held = new Set<string>();
const listeners = new Set<Listener>();
let pageTimer: number | undefined;

const notify = () => {
  listeners.forEach((listener) => listener());
};

export const holdSiteLoader = (id: string) => {
  if (held.has(id)) return;
  held.add(id);
  notify();
};

export const releaseSiteLoader = (id: string) => {
  if (held.delete(id)) notify();
};

export const isSiteLoaderHeld = () => held.size > 0;

export const subscribeSiteLoader = (listener: Listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

holdSiteLoader("page");

export const releasePageLoader = () => {
  if (pageTimer !== undefined) return;
  const remaining = MIN_SHOW_MS - (Date.now() - startedAt);
  if (remaining <= 0) {
    releaseSiteLoader("page");
    return;
  }
  pageTimer = window.setTimeout(() => {
    pageTimer = undefined;
    releaseSiteLoader("page");
  }, remaining);
};
