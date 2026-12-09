import { useState, useMemo } from "react";
import Container from "../../components/common/Container";
import PageBanner from "../../components/common/PageBanner";
import useSEO from "../../hooks/useSEO";
import { T, serif, loanTypes, fmt, applyProductKeys } from "./emiCalculatorData";
import { LoanTypePicker, Slider } from "./emiCalculatorControls";
import { useApplyGate } from "../../hooks/useApplyGate";
import { digitsOnly, formatIndianNumber } from "../../utils/formatters";
import EmiResultCard from "./EmiResultCard";
import RepaymentSchedule from "./RepaymentSchedule";
import EmiFaq from "./EmiFaq";
import { amortizationRows, computeEmi, type EmiEstimate } from "./emiMath";

const EMICalculatorPage = () => {
  useSEO({
    title: "EMI Calculator — Monthly Instalment & Interest",
    description:
      "Calculate your loan EMI, total interest and full repayment schedule for personal, home, vehicle and other loans. Free, instant and no sign-up needed.",
    path: "/emi-calculator",
  });

  const { requestApply, gate } = useApplyGate();

  const [selectedLoanId, setSelectedLoanId] = useState("personal");
  const [lastProductId, setLastProductId] = useState("personal");
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(11.0);
  const [loanTenure, setLoanTenure] = useState(3);
  const [tenureUnit, setTenureUnit] = useState<"months" | "years">("years");
  const [estimate, setEstimate] = useState<EmiEstimate | null>(null);

  const loan = useMemo(() => loanTypes.find((type) => type.id === selectedLoanId)!, [selectedLoanId]);

  const handleLoanTypeChange = (id: string) => {
    const nextLoan = loanTypes.find((type) => type.id === id)!;
    setSelectedLoanId(id);
    if (id === "custom") return;
    setLastProductId(id);
    setInterestRate(nextLoan.rate);
    setLoanAmount(Math.round((nextLoan.minAmt + nextLoan.maxAmt) / 10 / 1000) * 1000);
    setLoanTenure(Math.round((nextLoan.minTenure + nextLoan.maxTenure) / 2));
    setTenureUnit("years");
  };

  const handleRateChange = (rate: number) => {
    setInterestRate(rate);
    setSelectedLoanId("custom");
  };

  const handleAmountChange = (value: number) => {
    setLoanAmount(value);
    setSelectedLoanId("custom");
  };

  const handleTenureChange = (value: number) => {
    setLoanTenure(value);
    setSelectedLoanId("custom");
  };

  const amountSliderMax = Math.max(loan.maxAmt, loanAmount);

  const isCustom = selectedLoanId === "custom";
  const tenureMin = tenureUnit === "years"
    ? loan.minTenure
    : isCustom ? 1 : loan.minTenure * 12;
  const tenureMax = tenureUnit === "years" ? loan.maxTenure : loan.maxTenure * 12;

  const applyLoanFull = estimate
    ? loanTypes.find((type) => type.id === estimate.applyLoanId)?.full ?? "Personal Loan"
    : "";

  const estAmount = estimate?.amount ?? 0;
  const estMonths = estimate?.months ?? 0;

  const emi = estimate ? computeEmi(estimate.amount, estimate.rate, estimate.months) : 0;
  const totalPayment = emi * estMonths;
  const totalInterest = totalPayment - estAmount;

  const rows = useMemo(() => amortizationRows(estimate, emi), [estimate, emi]);

  return (
    <div className="min-h-screen" style={{ background: T.cream }}>
      <style>{`
        .emi-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          border-radius: 999px;
          background: linear-gradient(to right, var(--track-color) 0%, var(--track-color) var(--fill), #E2E8E7 var(--fill), #E2E8E7 100%);
          outline: none;
        }
        .emi-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px; height: 20px; border-radius: 50%;
          background: #fff;
          border: 3px solid var(--track-color);
          box-shadow: 0 2px 6px rgba(5,66,137,0.25);
          cursor: pointer;
          margin-top: -7px;
        }
        .emi-slider::-moz-range-thumb {
          width: 20px; height: 20px; border-radius: 50%;
          background: #fff;
          border: 3px solid var(--track-color);
          box-shadow: 0 2px 6px rgba(5,66,137,0.25);
          cursor: pointer;
        }
        .emi-slider::-moz-range-track { background: transparent; }
        .emi-no-spin::-webkit-outer-spin-button,
        .emi-no-spin::-webkit-inner-spin-button {
          -webkit-appearance: none;
          appearance: none;
          margin: 0;
        }
        .emi-no-spin { -moz-appearance: textfield; appearance: textfield; }
      `}</style>

      <PageBanner
        breadcrumb="EMI Calculator"
        title="Know Your EMI"
        highlight="Before You Borrow"
        tagline="Set the Amount, Rate and Tenure, then estimate to see your monthly instalment (Principle & Interest), total interest and year-by-year repayment schedule."
      />

      <Container>
        <div className="px-4 py-10 md:px-8">
          <div className="mx-auto max-w-6xl">

            {/* STEP 1 — loan type */}
            <section aria-labelledby="emi-loan-type" className="mb-4">
              <div
                className="flex flex-col gap-3 rounded-2xl border px-4 py-3 md:flex-row md:items-center md:justify-between md:gap-6"
                style={{ background: T.paper, borderColor: T.line, boxShadow: "0 18px 44px -34px rgba(4,78,116,0.5)" }}
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: T.inkSoft }}>
                    Loan type
                  </p>
                  <h2
                    id="emi-loan-type"
                    className="mt-0.5 text-base font-bold leading-tight md:text-[17px]"
                    style={{ ...serif, color: T.ink }}
                  >
                    What are you borrowing for?
                  </h2>
                </div>

                <LoanTypePicker value={selectedLoanId} onChange={handleLoanTypeChange} />
              </div>
            </section>

            <div className="grid gap-4 lg:grid-cols-2 lg:items-stretch">

              {/* LEFT — the three parameters */}
              <div className="space-y-4">

                <div
                  className="rounded-3xl border px-4 py-4 md:px-5 md:py-5"
                  style={{ background: T.paper, borderColor: T.line, boxShadow: "0 18px 44px -34px rgba(4,78,116,0.5)" }}
                >
                  <div className="space-y-2.5">

                    {/* Loan amount */}
                    <div className="rounded-2xl px-4 py-3" style={{ background: "#FBFDFD", border: `1px solid ${T.line}` }}>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                        <div className="min-w-0">
                          <p className="text-sm font-bold" style={{ color: T.ink }}>
                            <span className="mr-2 text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: T.inkSoft }}>
                              Step 1 ·{" "}<span className="rounded px-1 font-extrabold" style={{ color: T.emerald, background: T.emeraldSoft }}>Amount</span>
                            </span>
                            How much do you need?
                          </p>
                          <p className="mt-0.5 text-[11px]" style={{ color: T.inkSoft }}>
                            The amount you borrow, before any interest.
                          </p>
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                          <div
                            className="flex items-center gap-1 rounded-xl border bg-white px-2.5 py-1.5"
                            style={{ borderColor: T.emerald }}
                          >
                            <span className="text-sm font-bold" style={{ color: T.emerald }}>{"\u20B9"}</span>
                            <input
                              type="text"
                              inputMode="numeric"
                              autoComplete="off"
                              aria-label="Loan amount"
                              value={formatIndianNumber(String(loanAmount))}
                              onChange={(event) => handleAmountChange(Number(digitsOnly(event.target.value)) || 0)}
                              onBlur={() => setLoanAmount((value) => Math.max(0, value))}
                              className="w-28 bg-transparent text-right text-base font-extrabold tabular-nums focus:outline-none"
                              style={{ color: T.emerald }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-2.5">
                        <span className="shrink-0 text-[10.5px] tabular-nums" style={{ color: T.inkSoft }}>{fmt(0)}</span>
                        <div className="min-w-0 flex-1">
                          <Slider value={loanAmount} min={0} max={amountSliderMax} step={1000} onChange={handleAmountChange} color={T.emerald} />
                        </div>
                        <span className="shrink-0 text-[10.5px] tabular-nums" style={{ color: T.inkSoft }}>{fmt(amountSliderMax)}</span>
                      </div>
                    </div>

                    {/* Interest rate */}
                    <div className="rounded-2xl px-4 py-3" style={{ background: "#FBFDFD", border: `1px solid ${T.line}` }}>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                        <div className="min-w-0">
                          <p className="text-sm font-bold" style={{ color: T.ink }}>
                            <span className="mr-2 text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: T.inkSoft }}>
                              Step 2 ·{" "}<span className="rounded px-1 font-extrabold" style={{ color: T.rust, background: T.rustSoft }}>Rate</span>
                            </span>
                            At what interest rate?
                          </p>
                          <p className="mt-0.5 text-[11px]" style={{ color: T.inkSoft }}>
                            The rate per year, on the reducing balance.
                          </p>
                        </div>
                        <div
                          className="ml-auto flex items-center gap-1 rounded-xl border bg-white px-2.5 py-1.5"
                          style={{ borderColor: T.rust }}
                        >
                          <input
                            type="number"
                            min={0}
                            max={36}
                            step={0.1}
                            aria-label="Interest rate"
                            className="emi-no-spin w-14 bg-transparent text-right text-base font-extrabold tabular-nums focus:outline-none"
                            value={interestRate}
                            onChange={(event) => handleRateChange(Math.min(36, Math.max(0, Number(event.target.value))))}
                            style={{ color: T.rust }}
                          />
                          <span className="text-sm font-bold" style={{ color: T.rust }}>%</span>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-2.5">
                        <span className="shrink-0 text-[10.5px] tabular-nums" style={{ color: T.inkSoft }}>0%</span>
                        <div className="min-w-0 flex-1">
                          <Slider value={interestRate} min={0} max={36} step={0.1} onChange={handleRateChange} color={T.rust} />
                        </div>
                        <span className="shrink-0 text-[10.5px] tabular-nums" style={{ color: T.inkSoft }}>36%</span>
                      </div>
                    </div>

                    {/* Tenure */}
                    <div className="rounded-2xl px-4 py-3" style={{ background: "#FBFDFD", border: `1px solid ${T.line}` }}>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                        <div className="min-w-0">
                          <p className="text-sm font-bold" style={{ color: T.ink }}>
                            <span className="mr-2 text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: T.inkSoft }}>
                              Step 3 ·{" "}<span className="rounded px-1 font-extrabold" style={{ color: T.limeDark, background: T.limeSoft }}>Tenure</span>
                            </span>
                            Over how long?
                          </p>
                          <p className="mt-0.5 text-[11px]" style={{ color: T.inkSoft }}>
                            A longer tenure lowers the EMI but costs more in interest.
                          </p>
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                          <div
                            className="flex items-center rounded-xl border bg-white px-2.5 py-1.5"
                            style={{ borderColor: T.limeDark }}
                          >
                            <input
                              type="number"
                              aria-label="Loan tenure"
                              min={tenureMin}
                              max={tenureMax}
                              value={loanTenure}
                              onChange={(event) => handleTenureChange(Number(event.target.value))}
                              className="emi-no-spin w-12 bg-transparent text-right text-base font-extrabold tabular-nums focus:outline-none"
                              style={{ color: T.limeDark }}
                            />
                          </div>
                          <div className="flex rounded-xl p-0.5 text-[11px] font-bold" style={{ background: T.cream }}>
                            {(["years", "months"] as const).map((unit) => (
                              <button
                                key={unit}
                                type="button"
                                onClick={() => {
                                  setTenureUnit(unit);
                                  setLoanTenure(unit === "months" ? loanTenure * 12 : Math.round(loanTenure / 12));
                                  setSelectedLoanId("custom");
                                }}
                                className="cursor-pointer rounded-lg px-2.5 py-1 transition-all"
                                style={{
                                  background: tenureUnit === unit ? T.paper : "transparent",
                                  color: tenureUnit === unit ? T.navy : T.inkSoft,
                                  boxShadow: tenureUnit === unit ? "0 1px 3px rgba(0,0,0,0.12)" : "none",
                                }}
                              >
                                {unit === "years" ? "Yr" : "Mo"}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-2.5">
                        <span className="shrink-0 text-[10.5px] tabular-nums" style={{ color: T.inkSoft }}>
                          {tenureUnit === "years" ? `${tenureMin} Yr` : `${tenureMin} Mo`}
                        </span>
                        <div className="min-w-0 flex-1">
                          <Slider
                            value={loanTenure}
                            min={tenureMin}
                            max={tenureMax}
                            step={1}
                            onChange={handleTenureChange}
                            color={T.limeDark}
                          />
                        </div>
                        <span className="shrink-0 text-[10.5px] tabular-nums" style={{ color: T.inkSoft }}>
                          {tenureUnit === "years" ? `${tenureMax} Yr` : `${tenureMax} Mo`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setEstimate({
                      loanId: selectedLoanId,
                      applyLoanId: selectedLoanId === "custom" ? lastProductId : selectedLoanId,
                      amount: loanAmount,
                      rate: interestRate,
                      months: tenureUnit === "years" ? loanTenure * 12 : loanTenure,
                    })}
                    className="w-full cursor-pointer rounded-2xl px-6 py-3.5 text-sm font-bold transition-all hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0"
                    style={{ background: T.navy, color: "#fff", boxShadow: "0 20px 40px -26px rgba(4,78,116,0.95)" }}
                  >
                    {estimate ? "Recalculate EMI" : "Estimate EMI"} →
                  </button>
                </div>
              </div>

              {estimate ? (
                <EmiResultCard
                  estimate={estimate}
                  applyLoanFull={applyLoanFull}
                  emi={emi}
                  totalPayment={totalPayment}
                  totalInterest={totalInterest}
                  onApply={() => requestApply(applyProductKeys[estimate.applyLoanId] ?? "personal")}
                />
              ) : (
                <aside
                  aria-label="EMI result placeholder"
                  className="flex h-full flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-10 text-center"
                  style={{ borderColor: T.line, background: "rgba(255,255,255,0.5)" }}
                >
                  <div
                    className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ background: T.cream, border: `1px solid ${T.line}` }}
                  >
                    <span className="text-lg font-bold" style={{ color: T.navy }}>{"\u20B9"}</span>
                  </div>
                  <p className="mt-4 text-sm font-bold" style={{ color: T.ink }}>
                    Your EMI will appear here
                  </p>
                  <p className="mx-auto mt-1 max-w-xs text-[12px] leading-5" style={{ color: T.inkSoft }}>
                    Set the loan amount, interest rate and tenure, then press Estimate EMI to see your monthly instalment, total interest and repayment schedule.
                  </p>
                </aside>
              )}
            </div>
          </div>
        </div>
      </Container>

      {estimate && (
        <RepaymentSchedule rows={rows} amount={estAmount} totalInterest={totalInterest} />
      )}

      {gate}

      <EmiFaq />
    </div>
  );
};

export default EMICalculatorPage;
