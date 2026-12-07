import { useState, useMemo } from "react";
import Container from "../../components/common/Container";
import PageBanner from "../../components/common/PageBanner";
import useSEO from "../../hooks/useSEO";
import { T, serif, loanTypes, fmt, applyProductKeys } from "./emiCalculatorData";
import { LoanTypePicker, Slider } from "./emiCalculatorControls";
import { useCountUp } from "../../hooks/useCountUp";
import { useApplyGate } from "../../hooks/useApplyGate";
import { digitsOnly, formatIndianNumber } from "../../utils/formatters";

type EmiEstimate = {
  loanId: string;
  amount: number;
  rate: number;
  months: number;
};

const EMICalculatorPage = () => {
  useSEO({
    title: "EMI Calculator — Monthly Instalment & Interest",
    description:
      "Calculate your loan EMI, total interest and full repayment schedule for personal, home, vehicle and other loans. Free, instant and no sign-up needed.",
    path: "/emi-calculator",
  });

  const { requestApply, gate } = useApplyGate();

  const [selectedLoanId, setSelectedLoanId] = useState("personal");
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(11.0);
  const [loanTenure, setLoanTenure] = useState(3);
  const [tenureUnit, setTenureUnit] = useState<"months" | "years">("years");
  const [estimate, setEstimate] = useState<EmiEstimate | null>(null);

  const loan = useMemo(() => loanTypes.find(l => l.id === selectedLoanId)!, [selectedLoanId]);

  const handleLoanTypeChange = (id: string) => {
    const l = loanTypes.find(x => x.id === id)!;
    setSelectedLoanId(id);
    // Custom keeps the figures already dialled in — nothing to reset.
    if (id === "custom") return;
    setInterestRate(l.rate);
    setLoanAmount(Math.round((l.minAmt + l.maxAmt) / 10 / 1000) * 1000);
    setLoanTenure(Math.round((l.minTenure + l.maxTenure) / 2));
    setTenureUnit("years");
  };

  // Any hand-made change to the Amount / Rate / Tenure meters flips the picker
  // to Custom, so the loan type always matches what is on screen.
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

  // Custom is open-ended: ₹0, 0% p.a. and 1 month (or 1 year) upward.
  const isCustom = selectedLoanId === "custom";
  const tenureMin = tenureUnit === "years"
    ? loan.minTenure
    : isCustom ? 1 : loan.minTenure * 12;
  const tenureMax = tenureUnit === "years" ? loan.maxTenure : loan.maxTenure * 12;

  // Everything below is computed from the last submitted estimate, not the live
  // control values, so the result only changes when Estimate EMI is pressed.
  const estimateLoan = estimate ? loanTypes.find(l => l.id === estimate.loanId)! : loan;
  const estAmount = estimate?.amount ?? 0;
  const estRate = estimate?.rate ?? 0;
  const estMonths = estimate?.months ?? 0;

  const monthlyRate = estRate / 12 / 100;
  const emi = estAmount <= 0 || estMonths <= 0
    ? 0
    : monthlyRate === 0
      ? estAmount / estMonths
      : (estAmount * monthlyRate * Math.pow(1 + monthlyRate, estMonths)) /
      (Math.pow(1 + monthlyRate, estMonths) - 1);

  const totalPayment = emi * estMonths;
  const totalInterest = totalPayment - estAmount;

  const emiAnimated = useCountUp(emi);
  const interestAnimated = useCountUp(totalInterest);
  const totalAnimated = useCountUp(totalPayment);

  const tenureLabel = estMonths > 0
    ? estMonths % 12 === 0
      ? `${estMonths / 12} year${estMonths === 12 ? "" : "s"}`
      : `${estMonths} months`
    : "0 months";

  const interestShare = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;
  const principalShare = 100 - interestShare;

  const amortRows = useMemo(() => {
    const rows = [];
    const totalYears = Math.ceil(estMonths / 12);
    let balance = estAmount;
    for (let yr = 1; yr <= totalYears; yr++) {
      const mths = yr < totalYears ? 12 : estMonths - (totalYears - 1) * 12;
      let yPrincipal = 0, yInterest = 0;
      for (let m = 0; m < mths; m++) {
        const ip = balance * monthlyRate;
        const pp = emi - ip;
        yInterest += ip;
        yPrincipal += pp;
        balance -= pp;
      }
      rows.push({ yr, yPrincipal, yInterest, balance: Math.max(0, balance) });
    }
    return rows;
  }, [estAmount, monthlyRate, emi, estMonths]);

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

                {/* CONTROLS */}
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
                              onChange={e => handleAmountChange(Number(digitsOnly(e.target.value)) || 0)}
                              onBlur={() => setLoanAmount(v => Math.max(0, v))}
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

                    {/* Interest rate + bank */}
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
                            onChange={e => handleRateChange(Math.min(36, Math.max(0, Number(e.target.value))))}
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
                              onChange={e => handleTenureChange(Number(e.target.value))}
                              className="emi-no-spin w-12 bg-transparent text-right text-base font-extrabold tabular-nums focus:outline-none"
                              style={{ color: T.limeDark }}
                            />
                          </div>
                          <div className="flex rounded-xl p-0.5 text-[11px] font-bold" style={{ background: T.cream }}>
                            {(["years", "months"] as const).map(u => (
                              <button
                                key={u}
                                type="button"
                                onClick={() => {
                                  setTenureUnit(u);
                                  setLoanTenure(u === "months" ? loanTenure * 12 : Math.round(loanTenure / 12));
                                  setSelectedLoanId("custom");
                                }}
                                className="cursor-pointer rounded-lg px-2.5 py-1 transition-all"
                                style={{
                                  background: tenureUnit === u ? T.paper : "transparent",
                                  color: tenureUnit === u ? T.navy : T.inkSoft,
                                  boxShadow: tenureUnit === u ? "0 1px 3px rgba(0,0,0,0.12)" : "none",
                                }}
                              >
                                {u === "years" ? "Yr" : "Mo"}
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

                {/* ESTIMATE ACTION */}
                <div>
                  <button
                    type="button"
                    onClick={() => setEstimate({
                      loanId: selectedLoanId,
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

              {/* RESULT — right column, shown only after Estimate EMI */}
              {estimate ? (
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
                    {/* Headline */}
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.18em]" style={{ color: T.goldSoft }}>
                          Estimated monthly EMI
                        </p>
                        <span
                          className="rounded-full px-2.5 py-1 text-[10px] font-bold leading-none"
                          style={{ background: "rgba(255,255,255,0.16)" }}
                        >
                          {estimateLoan.full}
                        </span>
                      </div>

                      <p className="mt-3 text-[2.5rem] font-bold leading-none tabular-nums md:text-[2.9rem]" style={serif}>
                        {fmt(emiAnimated)}
                      </p>
                      <p className="mt-2 text-[12.5px]" style={{ color: T.onNavyMuted }}>
                        per month · {tenureLabel} · {estRate}% p.a.
                      </p>
                    </div>

                    {/* Split of every payment — ring chart */}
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
                            <span className="text-[13px] font-bold tabular-nums">{fmt(estAmount)}</span>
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
                          over {estMonths} monthly payments
                        </p>
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => requestApply(applyProductKeys[estimate.loanId] ?? "personal")}
                        className="w-full cursor-pointer rounded-xl py-3 text-sm font-bold transition-all hover:opacity-90 active:scale-[0.98]"
                        style={{ background: T.gold, color: T.navyDeep }}
                      >
                        Apply Now →
                      </button>
                    </div>
                  </div>
                </aside>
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

      {/* YEAR-BY-YEAR SCHEDULE — only after an estimate */}
      {estimate && (
        <div style={{ background: T.paper, borderTop: `1px solid ${T.line}` }}>
          <Container>
            <div className="px-4 py-10 md:px-8">
              <div className="mx-auto max-w-6xl">
                <h3 className="text-lg font-bold" style={{ ...serif, color: T.ink }}>Year-by-year repayment</h3>
                <p className="mt-1 text-sm" style={{ color: T.inkSoft }}>
                  How much you repay each year, and how much is still owed.
                </p>

                <div className="mt-5 overflow-x-auto rounded-2xl" style={{ border: `1px solid ${T.line}` }}>
                  <table className="w-full text-[13px] sm:text-sm">
                    <thead>
                      <tr style={{ background: T.navy }}>
                        {["Year", "Principal", "Interest", "Balance"].map(h => (
                          <th
                            key={h}
                            className="whitespace-nowrap px-2 py-3 sm:px-4 text-left text-[10.5px] font-semibold uppercase tracking-wide text-white"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {amortRows.map((row, i) => (
                        <tr
                          key={row.yr}
                          className="transition-colors"
                          style={{
                            background: i % 2 === 0 ? T.paper : "#F7FBFB",
                            borderBottom: `1px solid ${T.line}`,
                          }}
                        >
                          <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-bold" style={{ color: T.ink }}>
                            Year {row.yr}
                          </td>
                          <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-semibold tabular-nums" style={{ color: T.emerald }}>
                            {fmt(Math.round(row.yPrincipal))}
                          </td>
                          <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-semibold tabular-nums" style={{ color: T.rust }}>
                            {fmt(Math.round(row.yInterest))}
                          </td>
                          <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-bold tabular-nums" style={{ color: T.navy }}>
                            {fmt(Math.round(row.balance))}
                          </td>
                        </tr>
                      ))}
                      <tr style={{ borderTop: `2px solid ${T.gold}`, background: "#FBF7E6" }}>
                        <td className="px-2 py-3 sm:px-4 text-[10.5px] font-extrabold uppercase tracking-wide" style={{ color: T.ink }}>
                          Total
                        </td>
                        <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-extrabold tabular-nums" style={{ color: T.emerald }}>
                          {fmt(estAmount)}
                        </td>
                        <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-extrabold tabular-nums" style={{ color: T.rust }}>
                          {fmt(Math.round(totalInterest))}
                        </td>
                        <td className="px-2 py-3 sm:px-4 font-extrabold" style={{ color: T.inkSoft }}>—</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </Container>
        </div>
      )}

      {gate}

      {/* FAQ */}
      <div style={{ background: T.cream, borderTop: `1px solid ${T.line}` }}>
        <Container>
          <div className="px-4 py-10 md:px-8">
            <div className="mx-auto max-w-3xl">
              <h3 className="mb-6 text-center text-lg font-bold" style={{ ...serif, color: T.ink }}>
                Frequently asked questions
              </h3>
              <div className="space-y-2.5">
                {[
                  { q: "What is EMI?", a: "EMI (Equated Monthly Installment) is a fixed amount paid every month to repay your loan. It includes both the principal repayment and the interest charged." },
                  { q: "How is EMI calculated?", a: "EMI = [P × R × (1+R)^N] / [(1+R)^N – 1] where P = Principal, R = Monthly Interest Rate, N = Tenure in months." },
                  { q: "Does prepayment reduce my EMI?", a: "Yes. Partial prepayment reduces the outstanding principal, which reduces the interest component. You can either lower your EMI or shorten your tenure." },
                  { q: "Is this calculator accurate?", a: "Our tool uses the standard reducing balance method. Actual EMI may vary slightly based on the lender's processing fee or exact disbursement date." },
                ].map(faq => (
                  <details
                    key={faq.q}
                    className="group rounded-2xl"
                    style={{ background: T.paper, border: `1px solid ${T.line}` }}
                  >
                    <summary
                      className="flex cursor-pointer select-none list-none items-center justify-between gap-3 px-5 py-4 text-sm font-semibold"
                      style={{ color: T.ink }}
                    >
                      {faq.q}
                      <svg
                        className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                        fill="none"
                        stroke={T.gold}
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </summary>
                    <p className="px-5 pb-4 text-sm leading-relaxed" style={{ color: T.inkSoft }}>{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>

    </div>
  );
};

export default EMICalculatorPage;
