import { useEffect, useSyncExternalStore } from "react";
import siteLoaderEarth from "../../assets/siteLoaderEarth.svg";
import {
  isSiteLoaderHeld,
  releasePageLoader,
  releaseSiteLoader,
  subscribeSiteLoader,
} from "./siteLoader";
import "./SiteLoader.css";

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
      className="site-loader fixed inset-0 flex flex-col items-center justify-center px-6 text-center"
      style={{
        zIndex: 9999,
        background:
          "radial-gradient(circle at 50% 35%, rgba(0, 154, 191, 0.18) 0%, transparent 46%), linear-gradient(135deg, #07528f 0%, #007fa7 54%, #008c96 100%)",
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
          className="relative h-auto w-[min(58vw,26vh,220px)] select-none drop-shadow-[0_12px_28px_rgba(4,40,58,0.45)]"
          draggable={false}
        />
      </div>

      <div className="site-loader-brand flex flex-col items-center">
        <p className="site-loader-title font-bold uppercase text-(--brand-yellow)">
          Indexia Finance
        </p>
        <div className="site-loader-company">
          <span aria-hidden="true" className="site-loader-company-line" />
          <p className="site-loader-company-name font-bold text-white">
            An Indexia Group Company
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="site-loader-dots flex items-center"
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
