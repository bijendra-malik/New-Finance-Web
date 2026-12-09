import type { WcLoanOutcome } from "./models";
import MethodCard from "./MethodCard";
import RepaymentCapacity from "./RepaymentCapacity";

const unavailableCopy = (key: "turnover" | "gap") =>
  key === "turnover"
    ? "Add your annual turnover to see this method."
    : "Add your eligible current assets to see this method.";

const WorkingCapitalResult = ({ data }: { data: WcLoanOutcome }) => {
  const available = data.methods.filter((method) => method.available);
  const best = available.reduce((top, method) => Math.max(top, method.net), 0);

  return (
    <div className="space-y-3">
      <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">
        Eligibility by method
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {data.methods.map((method) => {
          const isBest = method.available && best > 0 && method.net === best && available.length > 1;
          const isLower = method.available && available.length > 1 && method.net < best;
          return (
            <MethodCard
              key={method.key}
              title={method.label}
              value={method.net}
              highlight={isBest}
              badge={
                isBest || isLower
                  ? { label: isBest ? "Higher" : "Lower", tone: isBest ? "primary" : "muted" }
                  : undefined
              }
              empty={method.available ? undefined : unavailableCopy(method.key)}
              inputs={
                method.key === "gap"
                  ? ["Eligible Current Assets Value", "Current liabilities", "Existing working capital loans (optional)"]
                  : ["Annual business turnover", "Existing working capital loans (optional)"]
              }
            />
          );
        })}
      </div>

      <RepaymentCapacity repayment={data.repayment} />
    </div>
  );
};

export default WorkingCapitalResult;
