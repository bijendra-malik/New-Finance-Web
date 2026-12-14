import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { type GoogleReview } from "../../constants/googleReviews";
import { GoogleStars } from "./googleReviews";

const TestimonialCard = ({
  review,
  featured = false,
}: {
  review: GoogleReview;
  featured?: boolean;
}) => {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const [hasMore, setHasMore] = useState(false);

  // Show the scroll hint only while more of the review is below the fold.
  useEffect(() => {
    const el = quoteRef.current;
    if (!el || !featured) {
      setHasMore(false);
      return;
    }
    const update = () => setHasMore(el.scrollTop + el.clientHeight < el.scrollHeight - 4);
    el.scrollTop = 0;
    update();
    const frame = window.requestAnimationFrame(update);
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    document.fonts?.ready.then(update).catch(() => { });
    return () => {
      window.cancelAnimationFrame(frame);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [featured, review.id]);

  return (
    <figure
      className={`relative flex h-full w-full flex-col items-center overflow-hidden rounded-3xl border bg-white px-4 py-4 text-center sm:px-6 sm:py-5 ${featured
        ? "border-(--brand-teal)/40 shadow-[0_30px_60px_-30px_rgba(6,106,156,0.5)]"
        : "border-slate-200/80 shadow-[0_18px_44px_-32px_rgba(6,106,156,0.45)]"
        }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, var(--brand-navy), var(--brand-teal), var(--brand-yellow))",
          opacity: featured ? 1 : 0.4,
        }}
      />

      <figcaption className="flex w-full shrink-0 items-center gap-2.5 text-left sm:gap-3">
        <img
          src={review.avatar}
          alt={`${review.name} profile photo`}
          width={56}
          height={56}
          loading="lazy"
          className="h-10 w-10 shrink-0 rounded-full object-cover ring-[3px] ring-(--surface-tint) sm:h-12 sm:w-12"
        />

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1 text-[15px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[16.5px]">
            <span className="truncate">{review.name}</span>
            <BadgeCheck
              aria-hidden="true"
              size={14}
              strokeWidth={2.2}
              className="shrink-0"
              style={{ color: "var(--brand-teal)" }}
            />
          </span>
          <span className="mt-1 flex items-center gap-1.5">
            <GoogleStars value={review.rating} size={13} />
            <span className="text-[11.5px] font-bold text-slate-700">
              {review.rating.toFixed(1)}
            </span>
          </span>
        </span>
      </figcaption>

      <div className="relative mt-3 flex min-h-0 flex-1 sm:mt-3.5">
        <blockquote
          ref={quoteRef}
          tabIndex={featured ? 0 : undefined}
          aria-label={featured ? `Full review by ${review.name}` : undefined}
          className={`flex h-full w-full text-[13px] leading-6 text-slate-600 ${featured
            ? "touch-pan-y overflow-y-auto overscroll-contain pr-1.5 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            : ""
            }`}
        >
          <p className={`m-auto w-full whitespace-pre-line ${featured ? "" : "line-clamp-2 sm:line-clamp-3"}`}>
            {review.quote}
          </p>
        </blockquote>

        {featured && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-linear-to-t from-white to-white/0 transition-opacity duration-300 ${hasMore ? "opacity-100" : "opacity-0"
              }`}
          />
        )}
      </div>

      <div className="mt-auto flex w-full shrink-0 items-center justify-center border-t border-slate-100 pt-2.5 sm:pt-3">
        <a
          href={review.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-(--brand-navy) transition-colors hover:underline"
        >
          See review on Google <ArrowUpRight size={11} strokeWidth={2.4} />
        </a>
      </div>
    </figure>
  );
};

export default TestimonialCard;
