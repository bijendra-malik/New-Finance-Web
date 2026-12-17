import { useEffect, useSyncExternalStore } from "react";
import siteLoaderEarth from "../../assets/siteLoaderEarth.svg";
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
      className="site-loader fixed inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center"
      style={{
        zIndex: 9999,
        background:
          "radial-gradient(circle at 50% 35%, rgba(38, 174, 144, 0.35) 0%, transparent 55%), linear-gradient(150deg, var(--brand-navy-deep, #04395e) 0%, var(--brand-navy, #066a9c) 55%, var(--brand-teal-deep, #0f7f7a) 100%)",
      }}
    >
      <div className="site-loader-earth relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="site-loader-ring absolute inset-0 rounded-full"
        />
        <img
          src={siteLoaderEarth}
          alt=""
          aria-hidden="true"
          className="relative h-auto w-[min(48vw,26vh,180px)] select-none drop-shadow-[0_12px_28px_rgba(4,40,58,0.45)]"
          draggable={false}
        />
      </div>

      <div className="mt-2 flex flex-col items-center gap-2">
        <p className="text-xl font-bold tracking-[0.22em] text-(--brand-yellow) uppercase sm:text-2xl">
          Indexia Finance
        </p>
        <span
          aria-hidden="true"
          className="block h-1 w-16 rounded-full bg-(--brand-teal)"
        />
        <p className="max-w-sm text-base italic leading-relaxed text-gray-200 sm:text-lg">
          Now, Right Bank will come to your doorstep.
        </p>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">
          An Indexia Group Company
        </p>
      </div>

      <div
        aria-hidden="true"
        className="mt-2 flex items-center gap-2.5"
      >
        <span className="site-loader-dot" />
        <span className="site-loader-dot" />
        <span className="site-loader-dot" />
      </div>
      <span className="sr-only">Loading, please wait</span>
    </div>
  );
};

export default SiteLoader;
