import { useMemo, useState } from "react";
import { applyProductKeys, loanTypes } from "./emiCalculatorData";
import { amortizationRows, computeEmi, type EmiEstimate } from "./emiMath";

export type TenureUnit = "months" | "years";

/** State and derived values for the EMI calculator form. */
export const useEmiCalculator = () => {
  const [selectedLoanId, setSelectedLoanId] = useState("personal");
  const [lastProductId, setLastProductId] = useState("personal");
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(11.0);
  const [loanTenure, setLoanTenure] = useState(3);
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>("years");
  const [estimate, setEstimate] = useState<EmiEstimate | null>(null);

  const loan = useMemo(() => loanTypes.find((type) => type.id === selectedLoanId)!, [selectedLoanId]);

  const changeLoanType = (id: string) => {
    const nextLoan = loanTypes.find((type) => type.id === id)!;
    setSelectedLoanId(id);
    if (id === "custom") return;
    setLastProductId(id);
    setInterestRate(nextLoan.rate);
    setLoanAmount(Math.round((nextLoan.minAmt + nextLoan.maxAmt) / 10 / 1000) * 1000);
    setLoanTenure(Math.round((nextLoan.minTenure + nextLoan.maxTenure) / 2));
    setTenureUnit("years");
  };

  const changeRate = (rate: number) => {
    setInterestRate(rate);
    setSelectedLoanId("custom");
  };

  const changeAmount = (value: number) => {
    setLoanAmount(value);
    setSelectedLoanId("custom");
  };

  const changeTenure = (value: number) => {
    setLoanTenure(value);
    setSelectedLoanId("custom");
  };

  const clampAmount = () => setLoanAmount((value) => Math.max(0, value));

  const changeTenureUnit = (unit: TenureUnit) => {
    setTenureUnit(unit);
    setLoanTenure(unit === "months" ? loanTenure * 12 : Math.round(loanTenure / 12));
    setSelectedLoanId("custom");
  };

  const isCustom = selectedLoanId === "custom";
  const amountSliderMax = Math.max(loan.maxAmt, loanAmount);
  const tenureMin = tenureUnit === "years" ? loan.minTenure : isCustom ? 1 : loan.minTenure * 12;
  const tenureMax = tenureUnit === "years" ? loan.maxTenure : loan.maxTenure * 12;

  const calculate = () => {
    setEstimate({
      applyLoanId: isCustom ? lastProductId : selectedLoanId,
      amount: loanAmount,
      rate: interestRate,
      months: tenureUnit === "years" ? loanTenure * 12 : loanTenure,
    });
  };

  const applyLoanFull = estimate
    ? loanTypes.find((type) => type.id === estimate.applyLoanId)?.full ?? "Personal Loan"
    : "";

  const estAmount = estimate?.amount ?? 0;
  const estMonths = estimate?.months ?? 0;
  const emi = estimate ? computeEmi(estimate.amount, estimate.rate, estimate.months) : 0;
  const totalPayment = emi * estMonths;
  const totalInterest = totalPayment - estAmount;
  const rows = useMemo(() => amortizationRows(estimate, emi), [estimate, emi]);

  return {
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
    applyProductKey: estimate ? applyProductKeys[estimate.applyLoanId] ?? "personal" : null,
    changeLoanType,
    changeRate,
    changeAmount,
    changeTenure,
    changeTenureUnit,
    calculate,
    clampAmount,
  };
};
