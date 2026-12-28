import { memo, useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import ScoreDial from "../loan-eligibility/ScoreDial";
import CreditReportModal from "../creditReport/CreditReportModal";
import { saveCreditReportResult } from "../creditReport/creditReportStore";
import type { CreditBureauId } from "../../constants/creditBureaus";
import {
  SCORE_MAX,
  SCORE_MIN,
  bandForScore,
  ratingForScore,
  type CreditBand,
} from "../loan-eligibility/creditScoreEvaluation";

const COMPARISON_BY_BAND: Record<CreditBand, number> = {
  poor: 12,
  average: 31,
  good: 48,
  excellent: 72,
};

const TARGET_SCORE = 750;
const AUTO_MIN = 740;
const AUTO_MAX = 760;
const AUTO_POINTS_PER_SECOND = 9;
const progressForScore = (score: number) =>
  (score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN);

// ── Label icon definitions (static, icons don't need translation) ─────────────
const labelIcons = {
  paymentHistory: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  ageType: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3 10h18M8 15h4" />
    </svg>
  ),
  utilization: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a9 9 0 1 1-6.4 15.4" />
      <path d="M12 3v9h9" opacity="0.55" />
      <circle cx="12" cy="12" r="2.2" />
    </svg>
  ),
  totalBalances: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5 12 4l9 5.5" />
      <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" />
    </svg>
  ),
  recentBehavior: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 15a9 9 0 0 1 17 0" />
      <path d="M12 12.5 15.5 9" />
      <circle cx="12" cy="13.5" r="1.6" />
    </svg>
  ),
  availableCredit: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="6" width="19" height="13" rx="2.5" />
      <path d="M2.5 10.5h19M6.5 15h3" />
    </svg>
  ),
};

// ── Label config (plain English text + tooltip) ────────────────────────
const labelDefs: { text: string; tip: string; side: "left" | "right"; iconKey: keyof typeof labelIcons }[] = [
  { text: "Payment History", tip: "Your Track Record Of On-Time Bill & EMI Payments", side: "left", iconKey: "paymentHistory" },
  { text: "Age & Type Of Credit", tip: "Length Of Your Credit History And Variety Of Credit Types", side: "left", iconKey: "ageType" },
  { text: "% Of Credit Utilization", tip: "How Much Of Your Available Credit Limit You Are Currently Using", side: "left", iconKey: "utilization" },
  { text: "Total Balances/Debt", tip: "Total Outstanding Amount Across All Your Loans And Credit Cards", side: "right", iconKey: "totalBalances" },
  { text: "Recent Credit Behavior", tip: "New Credit Applications And Recent Account Openings", side: "right", iconKey: "recentBehavior" },
  { text: "Available Credit", tip: "Total Credit Limit Minus Current Outstanding Balance", side: "right", iconKey: "availableCredit" },
];

// ── Pill card with tooltip ────────────────────────────────────────────────────
const LabelCard = memo(({
  text,
  tip,
  iconKey,
  variant = "pill",
  tipAlign = "center",
}: {
  text: string;
  tip: string;
  iconKey: keyof typeof labelIcons;
  variant?: "pill" | "tile";
  tipAlign?: "start" | "center" | "end";
}) => {
  const isTile = variant === "tile";
  const [show, setShow] = useState(false);
  const [placement, setPlacement] = useState<"above" | "below">("above");
  const cardRef = useRef<HTMLDivElement>(null);
  const openedByHover = useRef(false);

  const openTip = () => {
    const rect = cardRef.current?.getBoundingClientRect();
    setPlacement(rect && rect.top < 170 ? "below" : "above");
    setShow(true);
  };

  useEffect(() => {
    if (!show) return;
    const onPointerDown = (event: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setShow(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShow(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [show]);

  return (
    <div
      ref={cardRef}
      className={`group relative z-10 flex w-full cursor-pointer bg-white shadow-[0_14px_34px_-22px_rgba(6,106,156,0.55)] ring-1 ring-white/70 transition-all duration-200 hover:z-30 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-20px_rgba(6,106,156,0.5)] focus-within:z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-44) ${isTile
          ? "flex-col items-center justify-start gap-2 rounded-2xl px-2 py-3 text-center"
          : "items-center gap-3 rounded-full py-2.5 pl-2.5 pr-4"
        }`}
      tabIndex={0}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = true;
        openTip();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = false;
        setShow(false);
      }}
      onClick={() => {
        if (openedByHover.current) {
          openedByHover.current = false;
          return;
        }
        if (show) setShow(false);
        else openTip();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (show) setShow(false);
          else openTip();
        }
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) openTip();
      }}
      onBlur={() => setShow(false)}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-full bg-[#e6f5f1] text-(--brand-teal-deep) ${isTile ? "h-10 w-10" : "h-11 w-11"
          }`}
      >
        {labelIcons[iconKey]}
      </span>
      <span
        className={`font-bold leading-tight text-[#1e293b] ${isTile ? "text-[11px] sm:text-xs" : "flex-1 text-[13.5px] sm:text-sm"
          }`}
      >
        {text}
      </span>
      {!isTile && (
        <ChevronRight
          className="h-4 w-4 shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-(--brand-navy)"
          aria-hidden="true"
        />
      )}

      {show && (
        <div
          className={`pointer-events-none absolute z-40 rounded-xl bg-slate-800 px-3 py-2 text-center text-[11px] font-medium leading-snug text-white shadow-xl ${isTile ? "w-40 sm:w-48" : "w-56"
            } ${tipAlign === "start"
              ? "left-0"
              : tipAlign === "end"
                ? "right-0"
                : "left-1/2 -translate-x-1/2"
            } ${placement === "above" ? "bottom-full mb-2" : "top-full mt-2"}`}
        >
          {tip}
          <span
            aria-hidden="true"
            className={`absolute h-2 w-2 rotate-45 bg-slate-800 ${tipAlign === "start"
                ? "left-5"
                : tipAlign === "end"
                  ? "right-5"
                  : "left-1/2 -translate-x-1/2"
              } ${placement === "above" ? "top-full -translate-y-1" : "bottom-full translate-y-1"}`}
          />
        </div>
      )}
    </div>
  );
});

// ── Main Component ────────────────────────────────────────────────────────────
const CreditScore = () => {
  const navigate = useNavigate();
  const [reportOpen, setReportOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [score, setScore] = useState(TARGET_SCORE);
  const [hovering, setHovering] = useState(false);
  const [autoSweep, setAutoSweep] = useState(true);
  const scoreRef = useRef(TARGET_SCORE);
  const directionRef = useRef(1);
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.3 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || !visible || !autoSweep || hovering) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (scoreRef.current < AUTO_MIN || scoreRef.current > AUTO_MAX) {
      scoreRef.current = Math.min(AUTO_MAX, Math.max(AUTO_MIN, scoreRef.current));
      directionRef.current = 1;
    }

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(now - last, 80) / 1000;
      last = now;

      let next = scoreRef.current + directionRef.current * AUTO_POINTS_PER_SECOND * delta;
      if (next >= AUTO_MAX) {
        next = AUTO_MAX;
        directionRef.current = -1;
      } else if (next <= AUTO_MIN) {
        next = AUTO_MIN;
        directionRef.current = 1;
      }
      scoreRef.current = next;
      setScore(Math.round(next));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, visible, autoSweep, hovering]);

  const handleProgressChange = useCallback((progress: number) => {
    const next = Math.round(SCORE_MIN + progress * (SCORE_MAX - SCORE_MIN));
    setStarted(true);
    setAutoSweep(false);
    scoreRef.current = next;
    setScore(next);
  }, []);

  const handleChooseBureau = (bureauId: CreditBureauId) => {
    saveCreditReportResult(bureauId);
    setReportOpen(false);
    navigate("/know-your-score");
  };

  const { label: ratingLabel, tip: ratingTip } = ratingForScore(score);
  const comparison = COMPARISON_BY_BAND[bandForScore(score)];

  const leftLabels = labelDefs.filter((l) => l.side === "left");
  const rightLabels = labelDefs.filter((l) => l.side === "right");

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-slate-200/70 bg-(--section-bg) px-4 py-8 sm:px-6 sm:py-12"
    >
      {/* Soft background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Dot grids */}
        <div
          className="absolute left-8 top-48 hidden h-24 w-24 opacity-60 sm:block"
          style={{
            backgroundImage: "radial-gradient(rgba(38,174,144,0.4) 1.4px, transparent 1.4px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div
          className="absolute right-10 top-10 hidden h-24 w-32 opacity-60 sm:block"
          style={{
            backgroundImage: "radial-gradient(rgba(38,174,144,0.4) 1.4px, transparent 1.4px)",
            backgroundSize: "14px 14px",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">

        {/* Heading */}
        <div className="mb-3 flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-12 bg-[linear-gradient(90deg,transparent,var(--brand-navy-44))] sm:w-24" />
          <p className="rounded-full bg-white/70 px-4 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-(--brand-navy) ring-1 ring-(--brand-teal-33)">
            Credit Health
          </p>
          <span aria-hidden="true" className="h-px w-12 bg-[linear-gradient(90deg,var(--brand-navy-44),transparent)] sm:w-24" />
        </div>
        <h2 className="mx-auto max-w-2xl text-center text-[26px] font-extrabold leading-tight tracking-tight text-[#0f2a4a] sm:text-3xl md:text-[34px]">
          Get Your <span style={{ color: "var(--brand-teal)" }}>Credit Score</span> and Report
        </h2>
        <p className="mx-auto mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-2 text-center text-[11.5px] leading-snug text-slate-500 sm:text-sm">
          <span>Powered By TransUnion CIBIL / CRIF High Mark</span>
          <span aria-hidden="true" className="hidden text-slate-400 sm:inline">·</span>
          <span>Updated Instantly</span>
          <span aria-hidden="true" className="hidden text-slate-400 sm:inline">·</span>
          <span>No Impact On Score</span>
        </p>

        {/* Gauge row with pill cards on both sides */}
        <div className="mt-4 grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-6 sm:mt-7 lg:gap-10">

          {/* LEFT labels */}
          <div className="hidden flex-col gap-4 md:flex md:max-w-75 md:justify-self-end">
            {leftLabels.map((l) => (
              <LabelCard key={l.text} text={l.text} tip={l.tip} iconKey={l.iconKey} />
            ))}
          </div>

          {/* Score dial */}
          <div
            className="flex w-full max-w-[320px] justify-center justify-self-center sm:w-[320px]"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovering(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setHovering(false);
            }}
          >
            <ScoreDial
              progress={started ? progressForScore(score) : 0}
              label={ratingLabel}
              tip={ratingTip}
              caption={`Better Than ${comparison}% Of Users`}
              interactive
              onProgressChange={handleProgressChange}
            />
          </div>

          {/* RIGHT labels */}
          <div className="hidden flex-col gap-4 md:flex md:max-w-75 md:justify-self-start">
            {rightLabels.map((l) => (
              <LabelCard key={l.text} text={l.text} tip={l.tip} iconKey={l.iconKey} />
            ))}
          </div>

          {/* Mobile labels: 3 columns x 2 rows, icon above text */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 md:hidden">
            {labelDefs.map((l, index) => (
              <LabelCard
                key={l.text}
                text={l.text}
                tip={l.tip}
                iconKey={l.iconKey}
                variant="tile"
                tipAlign={index % 3 === 0 ? "start" : index % 3 === 2 ? "end" : "center"}
              />
            ))}
          </div>
        </div>

        {/* CTA button */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="group mt-6 flex w-full max-w-sm cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-6 py-3.5 text-center text-sm font-bold text-white shadow-[0_18px_34px_-16px_rgba(4,78,116,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_40px_-16px_rgba(4,78,116,0.6)] active:scale-[.99] sm:mt-8 md:text-base"
            style={{
              backgroundImage:
                "linear-gradient(115deg, #12b39b 0%, #0d8f92 48%, #0a5079 100%)",
            }}
          >
            Know Your Score
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 md:h-4.5 md:w-4.5" aria-hidden="true" />
          </button>

          <p className="mt-3 max-w-xs text-center text-[11px] text-slate-500">
            Checking Your Own Credit Score Doesn't Affect It.
          </p>

          {/* Improve link */}
          <div className="mt-6 flex w-full max-w-md items-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-[linear-gradient(90deg,transparent,var(--brand-teal-44))]" />
            <Link
              to="/how-to-improve-credit-score"
              className="shrink-0 text-[12.5px] font-bold text-(--brand-navy) transition-colors hover:text-(--brand-teal) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-44) rounded"
            >
              How To Improve Your Credit Score →
            </Link>
            <span aria-hidden="true" className="h-px flex-1 bg-[linear-gradient(90deg,var(--brand-teal-44),transparent)]" />
          </div>
        </div>
      </div>

      <CreditReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onChoose={handleChooseBureau}
      />
    </section>
  );
};

export default CreditScore;
