import { useEffect, useSyncExternalStore } from "react";
import {
  isSiteLoaderHeld,
  releasePageLoader,
  releaseSiteLoader,
  subscribeSiteLoader,
} from "./siteLoader";

const MAX_WAIT_MS = 15000;

const SiteLoader = () => {
  const held = useSyncExternalStore(subscribeSiteLoader, isSiteLoaderHeld, () => true);

  useEffect(() => {
    if (document.readyState === "complete") {
      releasePageLoader();
      return;
    }
    const onLoad = () => releasePageLoader();
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    if (!held) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [held]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      releasePageLoader();
      releaseSiteLoader("hero-video");
    }, MAX_WAIT_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (!held) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Indexia Finance"
      className="site-loader fixed inset-0 flex flex-col items-center justify-center gap-6"
      style={{
        zIndex: 9999,
        background:
          "linear-gradient(150deg, var(--brand-navy-deep, #04395e) 0%, var(--brand-navy, #066a9c) 55%, var(--brand-teal-deep, #0f7f7a) 100%)",
      }}
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-4 border-white/15"
        />
        <div
          aria-hidden="true"
          className="site-loader-ring absolute inset-0 rounded-full border-4 border-transparent"
          style={{ borderTopColor: "var(--brand-yellow, #f7c948)" }}
        />
        <span
          aria-hidden="true"
          className="text-2xl font-semibold tracking-tight text-white"
        >
          IF
        </span>
      </div>

      <p className="text-sm font-medium tracking-[0.2em] text-white/85 uppercase">
        Indexia Finance
      </p>
      <span className="sr-only">Loading, please wait</span>
    </div>
  );
};

export default SiteLoader;
