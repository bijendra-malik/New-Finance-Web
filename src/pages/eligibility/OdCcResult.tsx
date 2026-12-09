import { Receipt, Warehouse } from "lucide-react";
import type { WcLimitBreakdown } from "./models";
import MethodCard from "./MethodCard";
import RepaymentCapacity from "./RepaymentCapacity";

const OdCcResult = ({ data }: { data: WcLimitBreakdown }) => {
  const hasBalanceSheet = data.eligibleCurrentAssets > 0;
  const binding = hasBalanceSheet && data.drawingPower < data.turnoverLimit ? "drawing" : "turnover";

  return (
    <div className="space-y-3">
      <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">
        Eligibility by method
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <MethodCard
          icon={Receipt}
          title="Turnover method"
          value={data.turnoverLimit}
          highlight={binding === "turnover"}
          badge={
            binding === "turnover"
              ? { label: "Sets the limit", tone: "primary" }
              : hasBalanceSheet
                ? { label: "Higher" }
                : undefined
          }
          inputs={["Annual business turnover"]}
        />
        <MethodCard
          icon={Warehouse}
          title="Drawing power method"
          value={data.drawingPower}
          highlight={hasBalanceSheet && binding === "drawing"}
          badge={
            hasBalanceSheet
              ? binding === "drawing"
                ? { label: "Sets the limit", tone: "primary" }
                : { label: "Higher" }
              : undefined
          }
          empty={hasBalanceSheet ? undefined : "Add stock and receivables to assess drawing power."}
          inputs={["Stock / inventory", "Payments due from customers", "Other short-term liabilities"]}
        />
      </div>

      <RepaymentCapacity repayment={data.repayment} />
    </div>
  );
};

export default OdCcResult;
