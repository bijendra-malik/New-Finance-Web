import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { EMI_CARD_STYLE, EMI_FOCUS, T, fmt } from "./emiCalculatorData";
import { Slider } from "./emiCalculatorControls";
import { digitsOnly, formatIndianNumber } from "../../utils/formatters";
import type { TenureUnit } from "./useEmiCalculator";

interface EmiParameterPanelProps {
  loanAmount: number;
  interestRate: number;
  loanTenure: number;
  tenureUnit: TenureUnit;
  tenureMin: number;
  tenureMax: number;
  amountSliderMax: number;
  hasEstimate: boolean;
  onAmountChange: (value: number) => void;
  onAmountBlur: () => void;
  onRateChange: (value: number) => void;
  onTenureChange: (value: number) => void;
  onTenureUnitChange: (unit: TenureUnit) => void;
  onCalculate: () => void;
}

/** One numbered input step with a label, helper text, control and slider. */
const StepField = ({
  step,
  tag,
  tone,
  toneSoft,
  label,
  hint,
  control,
  children,
}: {
  step: number;
  tag: string;
  tone: string;
  toneSoft: string;
  label: string;
  hint: string;
  control: ReactNode;
  children: ReactNode;
}) => (
  <div className="rounded-2xl border px-3.5 py-3" style={{ background: "#FBFDFD", borderColor: T.line }}>
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
      <div className="min-w-0 flex-1 basis-48">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span
            aria-hidden="true"
            className="grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-extrabold tabular-nums"
            style={{ background: toneSoft, color: tone }}
          >
            {step}
          </span>
          <span className="text-[14px] font-bold leading-snug" style={{ color: T.ink }}>
            {label}
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest"
            style={{ color: tone, background: toneSoft }}
          >
            {tag}
          </span>
        </div>
        <p className="mt-0.5 pl-7 text-[11.5px] leading-4" style={{ color: T.inkSoft }}>
          {hint}
        </p>
      </div>
      <div className="ml-auto flex shrink-0 items-center gap-2">{control}</div>
    </div>
    <div className="mt-2 flex items-center gap-3">{children}</div>
  </div>
);

/** Numbered value entry box with a prefix or suffix. */
const ValueBox = ({
  tone,
  toneSoft,
  prefix,
  suffix,
  children,
}: {
  tone: string;
  toneSoft: string;
  prefix?: string;
  suffix?: string;
  children: ReactNode;
}) => (
  <div
    className="emi-control flex h-10 items-center gap-1.5 rounded-xl border bg-white px-3"
    style={{ borderColor: tone, "--ring-soft": toneSoft } as React.CSSProperties}
  >
    {prefix && (
      <span className="text-sm font-bold" style={{ color: tone }} aria-hidden="true">
        {prefix}
      </span>
    )}
    {children}
    {suffix && (
      <span className="text-sm font-bold" style={{ color: tone }} aria-hidden="true">
        {suffix}
      </span>
    )}
  </div>
);

const SliderEnd = ({ children }: { children: ReactNode }) => (
  <span className="shrink-0 text-[11px] tabular-nums" style={{ color: T.inkSoft }}>
    {children}
  </span>
);

const EmiParameterPanel = ({
  loanAmount,
  interestRate,
  loanTenure,
  tenureUnit,
  tenureMin,
  tenureMax,
  amountSliderMax,
  hasEstimate,
  onAmountChange,
  onAmountBlur,
  onRateChange,
  onTenureChange,
  onTenureUnitChange,
  onCalculate,
}: EmiParameterPanelProps) => (
  <div className="flex flex-col gap-3">
    <div className="rounded-3xl p-3 md:p-4" style={EMI_CARD_STYLE}>
      <div className="space-y-2.5">
        {/* Loan amount */}
        <StepField
          step={1}
          tag="Amount"
          tone={T.emerald}
          toneSoft={T.emeraldSoft}
          label="How much do you need?"
          hint="The amount you borrow, before any interest."
          control={
            <ValueBox tone={T.emerald} toneSoft={T.emeraldSoft} prefix={"\u20B9"}>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="off"
                aria-label="Loan amount"
                value={formatIndianNumber(String(loanAmount))}
                onChange={(event) => onAmountChange(Number(digitsOnly(event.target.value)) || 0)}
                onBlur={onAmountBlur}
                className="w-28 bg-transparent text-right text-[15px] font-bold tabular-nums focus:outline-none"
                style={{ color: T.emerald }}
              />
            </ValueBox>
          }
        >
          <SliderEnd>{fmt(0)}</SliderEnd>
          <div className="min-w-0 flex-1">
            <Slider value={loanAmount} min={0} max={amountSliderMax} step={1000} onChange={onAmountChange} color={T.emerald} ariaLabel="Loan amount" />
          </div>
          <SliderEnd>{fmt(amountSliderMax)}</SliderEnd>
        </StepField>

        {/* Interest rate */}
        <StepField
          step={2}
          tag="Rate"
          tone={T.rust}
          toneSoft={T.rustSoft}
          label="At what interest rate?"
          hint="The rate per year, on the reducing balance."
          control={
            <ValueBox tone={T.rust} toneSoft={T.rustSoft} suffix="%">
              <input
                type="number"
                min={0}
                max={36}
                step={0.1}
                aria-label="Interest rate"
                className="emi-no-spin w-14 bg-transparent text-right text-[15px] font-bold tabular-nums focus:outline-none"
                value={interestRate}
                onChange={(event) => onRateChange(Math.min(36, Math.max(0, Number(event.target.value))))}
                style={{ color: T.rust }}
              />
            </ValueBox>
          }
        >
          <SliderEnd>0%</SliderEnd>
          <div className="min-w-0 flex-1">
            <Slider value={interestRate} min={0} max={36} step={0.1} onChange={onRateChange} color={T.rust} ariaLabel="Interest rate" />
          </div>
          <SliderEnd>36%</SliderEnd>
        </StepField>

        {/* Tenure */}
        <StepField
          step={3}
          tag="Tenure"
          tone={T.limeDark}
          toneSoft={T.limeSoft}
          label="Over how long?"
          hint="A longer tenure lowers the EMI but costs more in interest."
          control={
            <>
              <ValueBox tone={T.limeDark} toneSoft={T.limeSoft}>
                <input
                  type="number"
                  aria-label="Loan tenure"
                  min={tenureMin}
                  max={tenureMax}
                  value={loanTenure}
                  onChange={(event) => onTenureChange(Number(event.target.value))}
                  className="emi-no-spin w-12 bg-transparent text-right text-[15px] font-bold tabular-nums focus:outline-none"
                  style={{ color: T.limeDark }}
                />
              </ValueBox>
              <div
                role="group"
                aria-label="Tenure unit"
                className="flex h-10 items-center rounded-xl p-1 text-xs font-bold"
                style={{ background: T.cream, border: `1px solid ${T.line}` }}
              >
                {(["years", "months"] as const).map((unit) => {
                  const activeUnit = tenureUnit === unit;
                  return (
                    <button
                      key={unit}
                      type="button"
                      aria-pressed={activeUnit}
                      onClick={() => onTenureUnitChange(unit)}
                      className={`h-8 min-w-9 cursor-pointer rounded-lg px-2.5 transition-colors ${EMI_FOCUS}`}
                      style={{
                        background: activeUnit ? T.paper : "transparent",
                        color: activeUnit ? T.navy : T.inkSoft,
                        boxShadow: activeUnit ? "0 1px 3px rgba(0,0,0,0.12)" : "none",
                      }}
                    >
                      {unit === "years" ? "Yr" : "Mo"}
                    </button>
                  );
                })}
              </div>
            </>
          }
        >
          <SliderEnd>
            {tenureUnit === "years" ? `${tenureMin} Yr` : `${tenureMin} Mo`}
          </SliderEnd>
          <div className="min-w-0 flex-1">
            <Slider
              value={loanTenure}
              min={tenureMin}
              max={tenureMax}
              step={1}
              onChange={onTenureChange}
              color={T.limeDark}
              ariaLabel="Loan tenure"
            />
          </div>
          <SliderEnd>
            {tenureUnit === "years" ? `${tenureMax} Yr` : `${tenureMax} Mo`}
          </SliderEnd>
        </StepField>
      </div>
    </div>

    <div className="mt-auto">
      <button
        type="button"
        onClick={onCalculate}
        className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${EMI_FOCUS}`}
        style={{ background: T.navy, color: "#fff", boxShadow: "0 20px 40px -26px rgba(4,78,116,0.95)" }}
      >
        {hasEstimate ? "Recalculate EMI" : "Estimate EMI"}
        <ArrowRight size={16} strokeWidth={2.4} aria-hidden="true" />
      </button>
    </div>
  </div>
);

export default EmiParameterPanel;
