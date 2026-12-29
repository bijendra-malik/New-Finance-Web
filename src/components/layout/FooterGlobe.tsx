import { useEffect, useRef, useState } from "react";
import globeVideo from "../../assets/logo-footer.webm";
import { useHeavyMediaAllowed } from "../../hooks/useHeavyMediaAllowed";

const MASK =
  "radial-gradient(circle, #000 58%, rgba(0,0,0,0.35) 72%, transparent 88%)";

const FooterGlobe = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaAllowed = useHeavyMediaAllowed();
  const [reachedFooter, setReachedFooter] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reachedFooter) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReachedFooter(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    observer.observe(v);
    return () => observer.disconnect();
  }, [reachedFooter]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !reachedFooter) return;
    v.defaultMuted = true;
    v.muted = true;
    const play = () => {
      v.play().catch(() => {});
    };
    play();
    v.addEventListener("pause", play);
    return () => v.removeEventListener("pause", play);
  }, [reachedFooter]);

  return (
    <div className="flex items-center justify-center self-center lg:order-2 lg:justify-self-center">
      <div className="relative aspect-square w-full max-w-44 sm:max-w-52 lg:w-52 lg:max-w-none xl:w-60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,var(--brand-teal-40)_0%,transparent_70%)]"
        />
        <video
          ref={videoRef}
          className="h-full w-full rounded-full object-cover"
          style={{ maskImage: MASK, WebkitMaskImage: MASK }}
          src={reachedFooter && mediaAllowed ? globeVideo : undefined}
          preload="none"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

export default FooterGlobe;
