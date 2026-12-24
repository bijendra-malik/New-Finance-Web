import Container from "../../components/common/Container";
import PageBanner from "../../components/common/PageBanner";
import useSEO from "../../hooks/useSEO";
import { useApplyGate } from "../../hooks/useApplyGate";
import { EMI_CARD_STYLE, T, serif } from "./emiCalculatorData";
import { LoanTypePicker } from "./emiCalculatorControls";
import EmiParameterPanel from "./EmiParameterPanel";
import EmiResultCard from "./EmiResultCard";
import RepaymentSchedule from "./RepaymentSchedule";
import EmiFaq from "./EmiFaq";
import { useEmiCalculator } from "./useEmiCalculator";
import "./emiCalculator.css";

const EMICalculatorPage = () => {
  useSEO({
    title: "EMI Calculator — Monthly Instalment & Interest",
    description:
      "Calculate your loan EMI, total interest and full repayment schedule for personal, home, vehicle and other loans. Free, instant and no sign-up needed.",
    path: "/emi-calculator",
  });

  const { requestApply, gate } = useApplyGate();
  const calculator = useEmiCalculator();
  const {
    selectedLoanId,
    loanAmount,
    interestRate,
    loanTenure,
    tenureUnit,
    estimate,
    amountSliderMax,
    tenureMin,
    tenureMax,
    applyLoanFull,
    estAmount,
    totalInterest,
    emi,
    totalPayment,
    rows,
    applyProductKey,
    changeLoanType,
    changeRate,
    changeAmount,
    changeTenure,
    changeTenureUnit,
    calculate,
    clampAmount,
  } = calculator;

  return (
    <div className="min-h-screen" style={{ background: T.cream }}>
      <PageBanner
        breadcrumb="EMI Calculator"
        title="Know Your EMI"
        highlight="Before You Borrow"
        tagline="Set the Amount, Rate and Tenure, then estimate to see your monthly instalment (Principal & Interest), total interest and year-by-year repayment schedule."
      />

      <Container>
        <div className="px-4 py-10 md:px-8">
          <div className="mx-auto max-w-6xl">

            {/* STEP 1 — loan type */}
            <section aria-labelledby="emi-loan-type" className="mb-4">
              <div
                className="flex flex-col gap-3 rounded-2xl px-4 py-3 md:flex-row md:items-center md:justify-between md:gap-6"
                style={EMI_CARD_STYLE}
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: T.inkSoft }}>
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

                <LoanTypePicker value={selectedLoanId} onChange={changeLoanType} />
              </div>
            </section>

            <div className="grid gap-4 lg:grid-cols-2 lg:items-stretch">

              {/* LEFT — the three parameters */}
              <EmiParameterPanel
                loanAmount={loanAmount}
                interestRate={interestRate}
                loanTenure={loanTenure}
                tenureUnit={tenureUnit}
                tenureMin={tenureMin}
                tenureMax={tenureMax}
                amountSliderMax={amountSliderMax}
                hasEstimate={Boolean(estimate)}
                onAmountChange={changeAmount}
                onAmountBlur={clampAmount}
                onRateChange={changeRate}
                onTenureChange={changeTenure}
                onTenureUnitChange={changeTenureUnit}
                onCalculate={calculate}
              />

              {estimate ? (
                <EmiResultCard
                  estimate={estimate}
                  applyLoanFull={applyLoanFull}
                  emi={emi}
                  totalPayment={totalPayment}
                  totalInterest={totalInterest}
                  onApply={() => requestApply(applyProductKey ?? "personal")}
                />
              ) : (
                <aside
                  aria-label="EMI result placeholder"
                  className="flex h-full flex-col items-center justify-center rounded-3xl px-5 py-8 text-center text-white sm:px-8"
                  style={{
                    background: "linear-gradient(158deg,#044e74 0%,#066a9c 58%,#0a6f7f 100%)",
                    boxShadow: "0 26px 60px -32px rgba(4,78,116,0.75)",
                  }}
                >
                  <div
                    className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.22)" }}
                  >
                    <span className="text-lg font-bold" style={{ color: T.gold }}>{"\u20B9"}</span>
                  </div>
                  <p className="mt-4 text-[15px] font-bold text-white">
                    Your EMI will appear here
                  </p>
                  <p className="mx-auto mt-1 max-w-sm text-xs leading-5" style={{ color: T.onNavyMuted }}>
                    Your monthly instalment, principal and interest split, total repayment and year-by-year schedule will show in this panel.
                  </p>

                  <ol className="mt-6 w-full max-w-sm space-y-2 text-left">
                    {[
                      "Choose a loan type above.",
                      "Set the amount, rate and tenure.",
                      "Press Estimate EMI to see your result.",
                    ].map((tip, index) => (
                      <li
                        key={tip}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-white"
                        style={{ background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.16)" }}
                      >
                        <span
                          aria-hidden="true"
                          className="grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-extrabold tabular-nums"
                          style={{ background: "rgba(255,255,255,0.16)", color: T.goldSoft }}
                        >
                          {index + 1}
                        </span>
                        {tip}
                      </li>
                    ))}
                  </ol>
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
