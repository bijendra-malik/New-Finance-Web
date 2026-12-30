import { Suspense, lazy, useState, useEffect, useRef } from "react";
import bannerVideo from "../assets/2.mp4";
import useSEO from "../hooks/useSEO";
import LoanProducts from "../components/sections/LoanProducts";
import { HERO_VIDEO_HOLD_ID, holdSiteLoader, releaseSiteLoader } from "../components/common/siteLoader";

const CreditScore = lazy(() => import("../components/sections/CreditScore"));
const ProductDetails = lazy(() => import("../components/sections/ProductDetails"));
const Partners = lazy(() => import("../components/sections/Partners"));
const Testimonials = lazy(() => import("../components/sections/Testimonials"));
const LoanEligibilityCTA = lazy(() => import("../components/sections/LoanEligibilityCTA"));
const HowWeWork = lazy(() => import("../components/sections/HowWeWork"));

const SectionFallback = () => <div className="min-h-105 bg-white" />;

const SectionHolder = ({ minHeight }: { minHeight: string }) => (
  <div aria-hidden className={`${minHeight} bg-white`} />
);

const Home = () => {
  useSEO({
    title: "Personal, Business, Home Loans & More Online",
    description:
      "Apply online for personal, business, home and 15+ other loan products with Indexia Finance. Quick eligibility check, transparent pricing and approvals within 48 hours.",
    path: "/",
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const release = () => releaseSiteLoader(HERO_VIDEO_HOLD_ID);

    if (v.readyState < 2) holdSiteLoader(HERO_VIDEO_HOLD_ID);
    if (v.readyState >= 2) release();

    v.addEventListener("loadeddata", release, { once: true });
    v.addEventListener("error", release, { once: true });

    return () => {
      v.removeEventListener("loadeddata", release);
      v.removeEventListener("error", release);
      releaseSiteLoader(HERO_VIDEO_HOLD_ID);
    };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    v.muted = true;
    v.volume = 0;

    const syncState = () => {

      setIsPaused(v.paused);
    };

    v.addEventListener("play", syncState);
    v.addEventListener("pause", syncState);

    if (!isPaused && v.paused) {
      v.play().catch(() => { });
    }
    if (isPaused && !v.paused) {
      v.pause();
    }

    return () => {
      v.removeEventListener("play", syncState);
      v.removeEventListener("pause", syncState);
    };
  }, [isPaused]);

  // Sync mute state to video element
  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !isMuted;
    v.muted = next;
    v.volume = next ? 0 : 0.6;
    setIsMuted(next);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (isPaused) {
      v.play().catch(() => { });
      // Bring audio back when resuming playback
      const unmuted = !isMuted;
      v.muted = unmuted ? false : true;
      v.volume = unmuted ? 0.6 : 0;
      setIsMuted(unmuted ? false : true);
      setIsPaused(false);
    } else {
      v.pause();
    }
  };

  return (
    <>
      <h1 className="sr-only">Indexia Finance — Personal, Business, Home Loans &amp; More Online</h1>
      {/* HERO BANNER */}
      <div className="hero relative w-full bg-white">
        <style>{`
        /* The hero starts below the fixed header */
        .hero { padding-top: var(--header-h); }
        .hero-stage {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #020617;
          height: calc(100vh - var(--header-h));
          min-height: 300px;
        }
        @supports (height: 100dvh) {
          .hero-stage { height: calc(100dvh - var(--header-h)); }
        }
        /* Small screens: the video shows its full 16:9 frame and the loan globes go below it */
        @media (max-width: 767px) {
          .hero-stage {
            height: auto;
            aspect-ratio: 16 / 9;
            min-height: 200px;
            max-height: calc(100vh - var(--header-h));
          }
          @supports (height: 100dvh) {
            .hero-stage { max-height: calc(100dvh - var(--header-h)); }
          }
        }
        /* Portrait tablets: follow the 16:9 video shape so it is not over-cropped */
        @media (min-width: 768px) and (max-width: 1023px) and (orientation: portrait) {
          .hero-stage { height: auto; 
          aspect-ratio: 16 / 9; 
          min-height: 380px; 
          }
        }
        /* Large screens: stretch the video to fill the screen while keeping the whole frame visible */
        @media (min-width: 1024px) {
          .hero-stage video { object-fit: fill; }
        }
        /* Loan globes: overlay the video on larger screens */
        .hero-products { 
        position: absolute; 
        inset-inline: 0.625rem; 
        bottom: 0.625rem; 
        z-index: var(--z-raised); 
        }
        /* Small screens: place the globes below the video as their own section */
        @media (max-width: 767px) {
          .hero-products {
            position: static;
            inset: auto;
            padding: 1rem 0 calc(0.9rem - 1px);
            background: var(--section-bg);
            border-top: 1px solid var(--border-subtle);
            border-bottom: 1px solid var(--border-subtle);
          }
        }
        /* Tablet and landscape phone widths: move the controls to the top-right so they clear the loan pill */
        @media (min-width: 768px) and (max-width: 1399px) {
          .hero-controls { top: 1rem; bottom: auto; }
        }
      `}</style>
        <div className="hero-stage">
          {/* Video background */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{ zIndex: "var(--z-base)" }}
          >
            <source src={bannerVideo} type="video/mp4" />
          </video>

          {/* Top accent line */}
          <div
            className="absolute top-0 left-0 w-full h-0.75"
            style={{ background: "linear-gradient(90deg, var(--brand-navy), var(--brand-teal), var(--brand-yellow))", zIndex: "var(--z-raised)" }}
          />

          {/* Play / Pause + Mute / Unmute controls — bottom-right of banner */}
          <button
            onClick={togglePlay}
            aria-label={isPaused ? "Play video" : "Pause video"}
            className="hero-controls absolute bottom-4 right-16 flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 hover:scale-110 active:scale-95"
            style={{
              background: "rgba(0,0,0,0.45)",
              border: "1.5px solid rgba(255,255,255,0.35)",
              zIndex: "var(--z-hero)",
              backdropFilter: "blur(4px)",
            }}
          >
            {isPaused ? (
              /* Play icon — paused */
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" stroke="none" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            ) : (
              /* Pause icon — playing */
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" stroke="none" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            )}
          </button>

          {/* Mute / Unmute toggle button — bottom-right of banner */}
          <button
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="hero-controls absolute bottom-4 right-4 flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 hover:scale-110 active:scale-95"
            style={{
              background: "rgba(0,0,0,0.45)",
              border: "1.5px solid rgba(255,255,255,0.35)",
              zIndex: "var(--z-hero)",
              backdropFilter: "blur(4px)",
            }}
          >
            {isMuted ? (
              /* Speaker with X — muted */
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              /* Speaker with waves — unmuted */
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>

        </div>

        <div className="hero-products">
          <LoanProducts />
        </div>
      </div>

      <Suspense fallback={<SectionHolder minHeight="min-h-[540px]" />}>
        <CreditScore />
      </Suspense>
      <Suspense fallback={<SectionHolder minHeight="min-h-[1270px]" />}>
        <ProductDetails />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Partners />
        <LoanEligibilityCTA />
        <HowWeWork />
        <Testimonials />
      </Suspense>
    </>
  );
};

export default Home;
