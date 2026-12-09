export type EmiEstimate = {
  loanId: string;
  applyLoanId: string;
  amount: number;
  rate: number;
  months: number;
};

export type AmortizationRow = {
  yr: number;
  yPrincipal: number;
  yInterest: number;
  balance: number;
};

/** Monthly instalment on a reducing balance. */
export const computeEmi = (amount: number, rate: number, months: number): number => {
  if (amount <= 0 || months <= 0) return 0;
  const monthlyRate = rate / 12 / 100;
  if (monthlyRate === 0) return amount / months;
  const growth = Math.pow(1 + monthlyRate, months);
  return (amount * monthlyRate * growth) / (growth - 1);
};

export const amortizationRows = (estimate: EmiEstimate | null, emi: number): AmortizationRow[] => {
  if (!estimate || estimate.amount <= 0 || estimate.months <= 0) return [];
  const monthlyRate = estimate.rate / 12 / 100;
  const totalYears = Math.ceil(estimate.months / 12);
  let balance = estimate.amount;
  const rows: AmortizationRow[] = [];
  for (let yr = 1; yr <= totalYears; yr++) {
    const months = yr < totalYears ? 12 : estimate.months - (totalYears - 1) * 12;
    let yPrincipal = 0;
    let yInterest = 0;
    for (let m = 0; m < months; m++) {
      const interestPart = balance * monthlyRate;
      const principalPart = emi - interestPart;
      yInterest += interestPart;
      yPrincipal += principalPart;
      balance -= principalPart;
    }
    rows.push({ yr, yPrincipal, yInterest, balance: Math.max(0, balance) });
  }
  return rows;
};

export const formatTenureLabel = (months: number): string => {
  if (months <= 0) return "0 months";
  if (months % 12 !== 0) return `${months} months`;
  return `${months / 12} year${months === 12 ? "" : "s"}`;
};

export const paymentShare = (totalPayment: number, totalInterest: number) => {
  const interestShare = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;
  return { interestShare, principalShare: 100 - interestShare };
};
