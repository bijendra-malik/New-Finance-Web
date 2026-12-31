export const ACCOUNT_TYPE_NAMES: Readonly<Record<string, string>> = {
  "00": "Other",
  "01": "Auto Loan (Personal)",
  "02": "Housing Loan",
  "03": "Property Loan",
  "04": "Loan Against Shares/Securities",
  "05": "Personal Loan",
  "06": "Consumer Loan",
  "07": "Gold Loan",
  "08": "Education Loan",
  "09": "Loan to Professional",
  "10": "Credit Card",
  "11": "Leasing",
  "12": "Overdraft",
  "13": "Two-wheeler Loan",
  "14": "Non-Funded Credit Facility",
  "15": "Loan Against Bank Deposits",
  "16": "Fleet Card",
  "17": "Commercial Vehicle Loan",
  "18": "Telco - Wireless",
  "19": "Telco - Broadband",
  "20": "Telco - Landline",
  "21": "Seller Financing",
  "22": "Seller Financing Soft",
  "23": "GECL Loan Secured",
  "24": "GECL Loan Unsecured",
  "31": "Secured Credit Card",
  "32": "Used Car Loan",
  "33": "Construction Equipment Loan",
  "34": "Tractor Loan",
  "35": "Corporate Credit Card",
  "36": "Kisan Credit Card",
  "37": "Loan on Credit Card",
  "38": "Prime Minister Jaan Dhan Yojana - Overdraft",
  "39": "Mudra Loans - Shishu / Kishor / Tarun",
  "40": "Microfinance - Business Loan",
  "41": "Microfinance - Personal Loan",
};

export const accountTypeName = (code: string): string => {
  if (!code) return "";
  return ACCOUNT_TYPE_NAMES[code.trim().padStart(2, "0")] ?? "";
};

const OWNERSHIP_NAMES: Readonly<Record<string, string>> = {
  "1": "Individual",
  "2": "Authorised User",
  "3": "Guarantor",
  "4": "Joint",
  "5": "Deceased",
};

export const ownershipName = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return OWNERSHIP_NAMES[trimmed] ?? trimmed;
};

export const ADDRESS_TYPE_NAMES: Readonly<Record<string, string>> = {
  "01": "Permanent Address",
  "02": "Residence Address",
  "03": "Office Address",
  "04": "Not Categorized",
  "05": "Mortgage Property Address",
};

export const RESIDENCE_CODE_NAMES: Readonly<Record<string, string>> = {
  "01": "Owned",
  "02": "Rented",
};

export const PAYMENT_FREQUENCY_NAMES: Readonly<Record<string, string>> = {
  "01": "Weekly",
  "02": "Fortnightly",
  "03": "Monthly",
  "04": "Quarterly",
  "05": "Bullet payment",
  "06": "Daily",
  "07": "Half yearly",
  "08": "Yearly",
  "09": "On-demand",
};

export const ACCOUNT_CONDITION_NAMES: Readonly<Record<string, string>> = {
  "00": "Restructured Loan",
  "01": "Restructured Loan (Govt. Mandated)",
  "02": "Written-off",
  "03": "Settled",
  "04": "Post (WO) Settled",
  "05": "Account Sold",
  "06": "Written Off and Account Sold",
  "07": "Account Purchased",
  "08": "Account Purchased and Written Off",
  "09": "Account Purchased and Settled",
  "10": "Account Purchased and Restructured",
  "11": "Restructured due to Natural Calamity",
  "12": "Restructured due to COVID-19",
};

export const COLLATERAL_TYPE_NAMES: Readonly<Record<string, string>> = {
  "00": "No Collateral",
  "01": "Property",
  "02": "Gold",
  "03": "Shares",
  "04": "Saving Account and Fixed Deposit",
};

export const codedName = (value: string, names: Readonly<Record<string, string>>): string => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (!/^\d+$/.test(trimmed)) return trimmed;
  return names[trimmed.padStart(2, "0")] ?? trimmed;
};
