import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GOOGLE_BUSINESS, GOOGLE_REVIEWS } from "../../constants/googleReviews";
import TestimonialCard from "./TestimonialCard";
import { GoogleG, GoogleStars } from "./googleReviews";

const offsetFrom = (index: number, active: number, total: number) => {
  let distance = index - active;
  if (distance > total / 2) distance -= total;
  if (distance < -total / 2) distance += total;
  return distance;
};

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = GOOGLE_REVIEWS.length;
  const review = GOOGLE_REVIEWS[active];

  const step = (delta: number) => setActive((current) => (current + delta + total) % total);

  const [restartKey, setRestartKey] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ x: number; y: number; id: number; mode: "none" | "h" | "v" } | null>(
    null,
  );
  const stepPx = useRef(0);
  const swipeJustHappened = useRef(false);
  const [dragProgress, setDragProgress] = useState(0);
  const [dragging, setDragging] = useState(false);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    const card = rowRef.current?.firstElementChild as HTMLElement | null;
    stepPx.current = Math.max(1, (card?.offsetWidth ?? 256) * 0.88);
    swipeStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId, mode: "none" };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    if (!start || start.id !== event.pointerId) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (start.mode === "none") {
      if (Math.abs(dx) < 8) {
        if (Math.abs(dy) > 12) start.mode = "v";
        return;
      }
      start.mode = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
      if (start.mode === "h") setDragging(true);
    }
    if (start.mode !== "h") return;

    const limit = stepPx.current * 1.15;
    const dxClamped = Math.max(-limit, Math.min(limit, dx));
    setDragProgress(-dxClamped / stepPx.current);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || start.id !== event.pointerId || start.mode !== "h") {
      setDragging(false);
      setDragProgress(0);
      return;
    }
    const dx = event.clientX - start.x;
    const delta = Math.round(-dx / stepPx.current);
    setDragging(false);
    setDragProgress(0);

    if (delta !== 0) {
      setActive((current) => (current + delta + total) % total);
      setRestartKey((key) => key + 1);
    }

    swipeJustHappened.current = true;
    window.setTimeout(() => {
      swipeJustHappened.current = false;
    }, 400);
  };

  useEffect(() => {
    if (paused || dragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((current) => (current + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, dragging, total, restartKey]);

  return (
    <section
      className="section-shell relative w-full overflow-hidden bg-(--surface-tint) px-4 sm:px-6"
      style={{ paddingBlock: "clamp(1.25rem, 3vw, 2.75rem)" }}
    >
      <div
        className="absolute left-0 top-0 h-0.5 w-full"
        style={{
          background:
            "linear-gradient(90deg, var(--brand-navy), var(--brand-teal), var(--brand-yellow))",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(38,174,144,0.16), rgba(238,247,251,0) 70%)",
        }}
      />

      <div className="relative z-(--z-raised) mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
          <div>
            <span aria-hidden="true" className="flex items-center gap-1.5">
              <span className="h-0.75 w-14 rounded-full bg-(--brand-teal)" />
              <span className="h-0.75 w-12 rounded-full bg-(--brand-yellow)" />
            </span>

            <h2
              className="mt-3 text-[26px] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-3xl md:text-4xl"
              style={{ color: "var(--brand-navy)" }}
            >
              What Our{" "}
              <span style={{ color: "var(--brand-teal)" }}>Customers</span> Say
            </h2>
            <p className="mt-2 max-w-xl text-[13px] leading-[1.6] text-slate-500 sm:mt-2.5 sm:text-sm">
              Real reviews from our Google business profile — nothing written for us.
            </p>
          </div>

          <a
            href={GOOGLE_BUSINESS.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3 self-start rounded-full bg-white py-2.5 pl-3.5 pr-4 shadow-[0_18px_38px_-26px_rgba(6,106,156,0.55)] ring-1 ring-slate-100 transition-shadow hover:shadow-[0_22px_46px_-24px_rgba(6,106,156,0.5)] sm:gap-3.5 sm:py-3 sm:pl-4 sm:pr-5 md:self-auto"
          >
            <GoogleG size={26} />
            <span
              className="text-[24px] font-black leading-none tracking-tight"
              style={{ color: "var(--brand-navy)" }}
            >
              {GOOGLE_BUSINESS.rating.toFixed(1)}
            </span>
            <span className="flex flex-col justify-center gap-1">
              <GoogleStars value={GOOGLE_BUSINESS.rating} size={20} />
              <span className="text-[10.5px] font-medium leading-none text-slate-500">
                {GOOGLE_BUSINESS.reviewCount} Reviews on Google
              </span>
            </span>
            <span className="sr-only">Read all reviews on Google</span>
          </a>
        </div>

        <div
          className="mt-5 sm:mt-7"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer Reviews"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipeStart.current = null;
            setDragging(false);
            setDragProgress(0);
          }}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            ref={rowRef}
            className="relative mx-auto flex h-64 w-full max-w-6xl touch-pan-y items-center justify-center"
          >
            {GOOGLE_REVIEWS.map((item, index) => {
              const distance = offsetFrom(index, active, total) - dragProgress;
              const t = Math.min(Math.abs(distance), 2);
              const sign = Math.sign(distance);
              const x = (t <= 1 ? t * 88 : 88 + (t - 1) * 38) * sign;
              const rotate = (t <= 1 ? t * 7 : 7 + (t - 1) * 6) * -sign;
              const scale = t <= 1 ? 1 - t * 0.13 : 0.87 - (t - 1) * 0.12;
              const opacity = t <= 1 ? 1 - t * 0.04 : 0.96 - (t - 1) * 0.36;
              const depth = Math.min(Math.round(t), 2);
              const isCenter = t < 0.5;

              return (
                <div
                  key={item.id}
                  role={isCenter ? undefined : "button"}
                  tabIndex={isCenter ? undefined : 0}
                  aria-label={
                    isCenter ? undefined : `Bring review ${index + 1} by ${item.name} to the centre`
                  }
                  onClick={
                    isCenter
                      ? undefined
                      : () => {
                        if (swipeJustHappened.current) return;
                        setActive(index);
                      }
                  }
                  onKeyDown={
                    isCenter
                      ? undefined
                      : (event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setActive(index);
                        }
                      }
                  }
                  className={`absolute top-1/2 left-1/2 h-64 w-64 motion-reduce:transition-none sm:w-82.5 ${dragging
                    ? "transition-none"
                    : "transition-[transform,opacity] duration-700 ease-[cubic-bezier(.22,.68,.36,1)]"
                    } ${t >= 1.5 ? "hidden lg:block" : ""} ${isCenter
                      ? ""
                      : "cursor-pointer [&_a]:pointer-events-none focus-visible:rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-navy)"
                    }`}
                  style={{
                    transform: `translate(calc(-50% + ${x}%), -50%) rotate(${rotate}deg) scale(${scale})`,
                    opacity,
                    zIndex: ["var(--z-dropdown)", "var(--z-hero)", "var(--z-raised)"][depth],
                    pointerEvents: "auto",
                  }}
                >
                  <TestimonialCard review={item} featured={isCenter} />
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-center gap-5 sm:mt-7 sm:gap-8">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Show previous review"
              className="grid h-8 w-8 place-items-center rounded-full bg-white transition-shadow duration-200 hover:shadow-[0_20px_34px_-14px_rgba(6,106,156,0.5)] sm:h-8 sm:w-8"
              style={{
                color: "var(--brand-navy)",
                boxShadow: "0 14px 28px -14px rgba(6,106,156,0.45)",
              }}
            >
              <ChevronLeft size={15} strokeWidth={3} />
            </button>

            <div className="flex items-center gap-2.5">
              {GOOGLE_REVIEWS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show review ${index + 1}: ${item.name}`}
                  aria-current={index === active}
                  className={`h-2.5 rounded-full transition-all duration-300 ${index === active
                    ? "w-10 bg-(--brand-teal)"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Show next review"
              className="grid h-8 w-8 place-items-center rounded-full bg-white transition-shadow duration-200 hover:shadow-[0_20px_34px_-14px_rgba(6,106,156,0.5)] sm:h-8 sm:w-8"
              style={{
                color: "var(--brand-navy)",
                boxShadow: "0 14px 28px -14px rgba(6,106,156,0.45)",
              }}
            >
              <ChevronRight size={15} strokeWidth={3} />
            </button>
          </div>

          <p className="sr-only" aria-live="polite">
            Review {active + 1} of {total}: {review.name}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
