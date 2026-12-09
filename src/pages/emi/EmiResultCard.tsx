import { T, serif, fmt } from "./emiCalculatorData";
import { useCountUp } from "../../hooks/useCountUp";
import { formatTenureLabel, paymentShare, type EmiEstimate } from "./emiMath";

interface EmiResultCardProps {
  estimate: EmiEstimate;
  applyLoanFull: string;
  emi: number;
  totalPayment: number;
  totalInterest: number;
  onApply: () => void;
}

const EmiResultCard = ({
  estimate,
  applyLoanFull,
  emi,
  totalPayment,
  totalInterest,
  onApply,
}: EmiResultCardProps) => {
  const emiAnimated = useCountUp(emi);
  const interestAnimated = useCountUp(totalInterest);
  const totalAnimated = useCountUp(totalPayment);
  const { interestShare, principalShare } = paymentShare(totalPayment, totalInterest);
  const tenureLabel = formatTenureLabel(estimate.months);

  return (
    <aside
      id="emi-result"
      aria-live="polite"
      className="scroll-mt-24 flex h-full flex-col overflow-hidden rounded-3xl"
      style={{
        background: "linear-gradient(158deg,#044e74 0%,#066a9c 58%,#0a6f7f 100%)",
        color: "#fff",
        boxShadow: "0 26px 60px -32px rgba(4,78,116,0.75)",
      }}
    >
      <div className="flex h-full flex-col gap-5 p-5 md:p-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.18em]" style={{ color: T.goldSoft }}>
              Estimated monthly EMI
            </p>
            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-bold leading-none"
              style={{ background: "rgba(255,255,255,0.16)" }}
            >
              {applyLoanFull}
            </span>
          </div>

          <p className="mt-3 text-[2.5rem] font-bold leading-none tabular-nums md:text-[2.9rem]" style={serif}>
            {fmt(emiAnimated)}
          </p>
          <p className="mt-2 text-[12.5px]" style={{ color: T.onNavyMuted }}>
            per month · {tenureLabel} · {estimate.rate}% p.a.
          </p>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-5 sm:flex-row sm:gap-6">
          <div className="relative h-36 w-36 shrink-0">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full -rotate-90"
              role="img"
              aria-label={`Of the total payment, ${principalShare.toFixed(0)}% is principal and ${interestShare.toFixed(0)}% is interest`}
            >
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="11" />
              <circle
                cx="50" cy="50" r="42" fill="none"
                stroke={T.emerald}
                strokeWidth="11"
                strokeDasharray={`${(principalShare / 100) * 263.9} 263.9`}
                style={{ transition: "stroke-dasharray .4s ease" }}
              />
              <circle
                cx="50" cy="50" r="42" fill="none"
                stroke={T.gold}
                strokeWidth="11"
                strokeDasharray={`${(interestShare / 100) * 263.9} 263.9`}
                strokeDashoffset={`${-(principalShare / 100) * 263.9}`}
                style={{ transition: "stroke-dasharray .4s ease, stroke-dashoffset .4s ease" }}
              />
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[9px] font-bold uppercase tracking-[0.14em]" style={{ color: T.onNavyMuted }}>
                Interest
              </span>
              <span className="text-xl font-bold leading-tight tabular-nums">{interestShare.toFixed(0)}%</span>
              <span className="text-[9px]" style={{ color: T.onNavyMuted }}>of total</span>
            </div>
          </div>

          <div className="w-full space-y-2">
            <div className="rounded-xl px-3 py-2" style={{ background: "rgba(255,255,255,0.09)" }}>
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[11px] font-semibold" style={{ color: T.onNavyMuted }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: T.emerald }} />
                  Principal
                </span>
                <span className="text-[13px] font-bold tabular-nums">{fmt(estimate.amount)}</span>
              </div>
              <p className="mt-0.5 pl-4 text-[10px]" style={{ color: T.onNavyMuted }}>
                {principalShare.toFixed(0)}% of every payment
              </p>
            </div>

            <div className="rounded-xl px-3 py-2" style={{ background: "rgba(255,255,255,0.09)" }}>
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[11px] font-semibold" style={{ color: T.onNavyMuted }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: T.gold }} />
                  Interest
                </span>
                <span className="text-[13px] font-bold tabular-nums">{fmt(interestAnimated)}</span>
              </div>
              <p className="mt-0.5 pl-4 text-[10px]" style={{ color: T.onNavyMuted }}>
                {interestShare.toFixed(0)}% of every payment
              </p>
            </div>

            <div
              className="flex items-center justify-between gap-3 border-t px-1 pt-2"
              style={{ borderColor: "rgba(255,255,255,0.22)" }}
            >
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em]" style={{ color: T.onNavyMuted }}>
                Total repayment
              </span>
              <span className="text-sm font-bold tabular-nums">{fmt(totalAnimated)}</span>
            </div>
            <p className="px-1 text-[10px]" style={{ color: T.onNavyMuted }}>
              over {estimate.months} monthly payments
            </p>
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={onApply}
            className="w-full cursor-pointer rounded-xl py-3 text-sm font-bold transition-all hover:opacity-90 active:scale-[0.98]"
            style={{ background: T.gold, color: T.navyDeep }}
          >
            Apply Now →
          </button>
        </div>
      </div>
    </aside>
  );
};

export default EmiResultCard;
