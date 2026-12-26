import { useEffect, useSyncExternalStore } from "react";
import siteLoaderEarth from "../../assets/siteLoaderEarth.svg";
import {
  HERO_VIDEO_HOLD_ID,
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
      releaseSiteLoader(HERO_VIDEO_HOLD_ID);
    }, MAX_WAIT_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      role="status"
      className={`site-loader fixed inset-0 flex flex-col items-center justify-center px-6 text-center${held ? "" : " site-loader--leaving"}`}
    >
      <div className="site-loader-earth">
        <span aria-hidden="true" className="site-loader-halo" />
        <span aria-hidden="true" className="site-loader-ring" />
        <span aria-hidden="true" className="site-loader-ring site-loader-ring--outer" />
        <img
          src={siteLoaderEarth}
          alt=""
          aria-hidden="true"
          className="site-loader-globe select-none"
          draggable={false}
        />
        <span aria-hidden="true" className="site-loader-shadow" />
      </div>

      <div className="site-loader-brand">
        <p className="site-loader-title uppercase">Indexia Finance</p>
        <div className="site-loader-company">
          <span aria-hidden="true" className="site-loader-rule" />
          <p className="site-loader-company-name">An Indexia Group Company</p>
        </div>
      </div>

      <div aria-hidden="true" className="site-loader-dots">
        <span className="site-loader-dot" />
        <span className="site-loader-dot" />
        <span className="site-loader-dot" />
      </div>
      <span className="sr-only">Loading, please wait</span>
    </div>
  );
};

export default SiteLoader;
