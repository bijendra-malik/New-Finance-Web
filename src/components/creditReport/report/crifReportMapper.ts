import { asRecord, asText } from "../../../utils/objects";
import type {
  CreditReportDetails,
  ReportAddress,
  ReportFactor,
  ReportInquiry,
  ReportPaymentMonth,
  ReportScorePoint,
  ReportSummaryField,
  ReportSummaryGroup,
  ReportTradeLine,
} from "./reportTypes";
import { firstText, recordList } from "./reportRecordUtils";

const CRIF_MONTHS: Readonly<Record<string, string>> = {
  JAN: "01",
  FEB: "02",
  MAR: "03",
  APR: "04",
  MAY: "05",
  JUN: "06",
  JUL: "07",
  AUG: "08",
  SEP: "09",
  OCT: "10",
  NOV: "11",
  DEC: "12",
};

const readCrifReport = (reportData: unknown): Record<string, unknown> | null => {
  const root = asRecord(reportData);
  const data = asRecord(root?.data);
  return asRecord(data?.credit_report);
};

/** CRIF dates are DD-MM-YYYY. Convert them to YYYY-MM-DD for the UI. */
const crifDate = (value: string): string => {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value.trim());
  return match ? `${match[3]}-${match[2]}-${match[1]}` : value.trim();
};

/** CRIF payment history months are Mon:YYYY. Convert them to YYYY-MM-01. */
const crifMonthDate = (value: string): string => {
  const match = /^([A-Za-z]{3,}):(\d{4})$/.exec(value.trim());
  if (!match) return value.trim();
  const month = CRIF_MONTHS[match[1].slice(0, 3).toUpperCase()];
  return month ? `${match[2]}-${month}-01` : value.trim();
};

/** CRIF amounts use commas ("49,500"). The UI number formatter needs plain digits. */
const crifAmount = (value: string): string => value.replace(/,/g, "").trim();

const firstPositive = (...values: readonly string[]): string => {
  for (const value of values) {
    const plain = crifAmount(value);
    if (plain && Number(plain) > 0) return plain;
  }
  return "";
};

const normalizeAddress = (value: string): string => {
  const cleaned = value
    .replace(/\s+/g, " ")
    .replace(/(?:^|,)\s*-+(?=\s*,|$)/g, "")
    .replace(/\s*,\s*/g, ", ")
    .replace(/^(?:,\s*)+/, "")
    .replace(/(?:,\s*)+$/, "")
    .trim();
  return /[A-Za-z0-9]/.test(cleaned) ? cleaned : "";
};

interface InstallmentDetails {
  amount: string;
  frequency: string;
}

/** INSTALLMENT-AMT looks like "8,250/Monthly/Monthly". */
const readInstallment = (value: string): InstallmentDetails => {
  const [amount = "", ...rest] = value.split("/").map((part) => part.trim());
  const frequency = rest.find((part) => part && !/^\d+$/.test(part)) ?? "";
  return { amount: crifAmount(amount), frequency };
};

/** COMBINED-PAYMENT-HISTORY looks like "Aug:2026,000/STD|Nov:2026,030/STD|". Keep DPD + status. */
const readPaymentHistory = (value: string): ReportPaymentMonth[] => {
  if (!value) return [];
  const months: ReportPaymentMonth[] = [];
  for (const segment of value.split("|")) {
    const item = segment.trim();
    if (!item) continue;
    const comma = item.indexOf(",");
    const datePart = (comma >= 0 ? item.slice(0, comma) : item).trim();
    const status = (comma >= 0 ? item.slice(comma + 1) : "").trim();
    months.push({ date: crifMonthDate(datePart), status });
  }
  return months;
};

const readTradeLines = (report: Record<string, unknown>): ReportTradeLine[] => {
  const responses = asRecord(report.RESPONSES);
  return recordList(responses?.RESPONSE)
    .map((response) => asRecord(response["LOAN-DETAILS"]))
    .filter((loan): loan is Record<string, unknown> => loan !== null)
    .map((loan) => {
      const installment = readInstallment(firstText(loan, ["INSTALLMENT-AMT"]));
      const security = recordList(
        asRecord(loan["SECURITY-DETAILS"])?.["SECURITY-DETAIL"],
      )[0] ?? null;
      return {
        creditorName: firstText(loan, ["CREDIT-GUARANTOR"]),
        accountNumber: firstText(loan, ["ACCT-NUMBER"]),
        accountTypeCode: "",
        accountTypeLabel: firstText(loan, ["ACCT-TYPE"]),
        ownership: firstText(loan, ["OWNERSHIP-IND"]),
        ownershipCode: "",
        status: firstText(loan, ["ACCOUNT-STATUS"]),
        subscriberCode: "",
        statusDate: "",
        dateOpened: crifDate(firstText(loan, ["DISBURSED-DT"])),
        dateClosed: crifDate(firstText(loan, ["CLOSED-DATE"])),
        dateLastPayment: crifDate(firstText(loan, ["LAST-PAYMENT-DATE"])),
        dateReported: crifDate(firstText(loan, ["DATE-REPORTED"])),
        highBalance: crifAmount(firstText(loan, ["DISBURSED-AMT"])),
        currentBalance: crifAmount(firstText(loan, ["CURRENT-BAL"])),
        emiAmount: installment.amount,
        amountPastDue: crifAmount(firstText(loan, ["OVERDUE-AMT"])),
        creditLimit: crifAmount(firstText(loan, ["CREDIT-LIMIT"])),
        interestRate: firstText(loan, ["INTEREST-RATE"]),
        tenureMonths: firstPositive(
          firstText(loan, ["ORIGINAL-TERM"]),
          firstText(loan, ["REPAYMENT-TENURE"]),
          firstText(loan, ["TERM-TO-MATURITY"]),
        ),
        actualPaymentAmount: crifAmount(
          firstText(loan, ["LAST-PAID-AMOUNT"]) || firstText(loan, ["ACTUAL-PAYMENT"]),
        ),
        paymentFrequency: installment.frequency,
        paymentFrequencyCode: "",
        cashLimit: crifAmount(firstText(loan, ["CASH-LIMIT"])),
        settlementAmount: crifAmount(firstText(loan, ["SETTLEMENT-AMT"])),
        writtenOffTotal: crifAmount(firstText(loan, ["WRITE-OFF-AMT"])),
        writtenOffPrincipal: crifAmount(firstText(loan, ["PRINCIPAL-WRITE-OFF-AMT"])),
        paymentHistory: readPaymentHistory(firstText(loan, ["COMBINED-PAYMENT-HISTORY"])),
        creditGuarantorGroup: firstText(loan, ["CREDIT-GRANTOR-GROUP"]),
        creditGuarantorType: firstText(loan, ["CREDIT-GRANTOR-TYPE"]),
        matchedType: firstText(loan, ["MATCHED-TYPE"]),
        linkedAccounts: firstText(loan, ["LINKED-ACCOUNTS"]),
        securityStatus: firstText(loan, ["SECURITY-STATUS"]),
        securityType: firstText(security, ["SECURITY-TYPE"]),
        securityValue: crifAmount(firstText(security, ["SECURITY-VALUE"])),
        accountRemarks: firstText(loan, ["ACCOUNT-REMARKS"]),
        accountInDispute: firstText(loan, ["ACCT-IN-DISPUTE"]),
        suitFiledStatus: firstText(loan, ["SUIT-FILED-WILFUL-DEFAULT-STATUS"]),
        writtenOffSettledStatus: firstText(loan, ["WRITTEN-OFF-SETTLED-STATUS"]),
        writeOffDate: crifDate(firstText(loan, ["WRITE-OFF-DT"])),
        suitFiledDate: crifDate(firstText(loan, ["SUIT-FILED-DT"])),
        obligation: crifAmount(firstText(loan, ["OBLIGATION"])),
        originalTerm: crifAmount(firstText(loan, ["ORIGINAL-TERM"])),
        termToMaturity: crifAmount(firstText(loan, ["TERM-TO-MATURITY"])),
        repaymentTenure: crifAmount(firstText(loan, ["REPAYMENT-TENURE"])),
        occupation: firstText(loan, ["OCCUPATION"]),
        incomeFrequency: firstText(loan, ["INCOME-FREQUENCY"]),
        incomeAmount: crifAmount(firstText(loan, ["INCOME-AMOUNT"])),
      };
    })
    .filter((line) => line.creditorName || line.accountNumber);
};

const readInquiries = (report: Record<string, unknown>): ReportInquiry[] => {
  const block = asRecord(report["INQUIRY-HISTORY"]);
  return recordList(block?.HISTORY)
    .map((item) => {
      const purpose = firstText(item, ["PURPOSE"]);
      return {
        date: crifDate(firstText(item, ["INQUIRY-DATE"])),
        subscriberName: firstText(item, ["MEMBER-NAME"]),
        amount: crifAmount(firstText(item, ["AMOUNT"])),
        inquiryType: purpose,
        purpose,
        purposeCode: "",
        controlNumber: "",
      };
    })
    .filter((inquiry) => inquiry.subscriberName || inquiry.date);
};

const readAddresses = (
  request: Record<string, unknown> | null,
  report: Record<string, unknown>,
): ReportAddress[] => {
  const emptyAddress = (line: string, pincode: string, reportedDate: string): ReportAddress => ({
    line,
    addressType: "",
    addressTypeCode: "",
    residenceCode: "",
    residenceCodeCode: "",
    reportedBy: "",
    pincode,
    region: "",
    reportedDate,
  });
  const pincodeOf = (line: string): string => /\b(\d{6})\b/.exec(line)?.[1] ?? "";
  const variations = asRecord(asRecord(report["PERSONAL-INFO-VARIATION"])?.["ADDRESS-VARIATIONS"]);
  const varied = recordList(variations?.VARIATION)
    .map((item) => ({
      line: normalizeAddress(firstText(item, ["VALUE"])),
      reportedDate: crifDate(firstText(item, ["REPORTED-DATE"])),
    }))
    .filter((item) => item.line)
    .sort((left, right) => right.reportedDate.localeCompare(left.reportedDate));

  const addresses: ReportAddress[] = [];
  const seen = new Set<string>();
  const add = (line: string, reportedDate: string) => {
    const key = line.toLowerCase();
    if (!line || seen.has(key)) return;
    seen.add(key);
    addresses.push(emptyAddress(line, pincodeOf(line), reportedDate));
  };

  for (const item of varied) add(item.line, item.reportedDate);
  add(normalizeAddress(firstText(request, ["ADDRESS-1"])), "");
  return addresses;
};

const ACCOUNT_SUMMARY_FIELDS: readonly {
  suffix: string;
  label: string;
  kind: "text" | "amount";
}[] = [
  { suffix: "NUMBER-OF-ACCOUNTS", label: "Number of accounts", kind: "text" },
  { suffix: "ACTIVE-NUMBER-OF-ACCOUNTS", label: "Active accounts", kind: "text" },
  { suffix: "OVERDUE-NUMBER-OF-ACCOUNTS", label: "Overdue accounts", kind: "text" },
  { suffix: "SECURED-NUMBER-OF-ACCOUNTS", label: "Secured accounts", kind: "text" },
  { suffix: "UNSECURED-NUMBER-OF-ACCOUNTS", label: "Unsecured accounts", kind: "text" },
  { suffix: "UNTAGGED-NUMBER-OF-ACCOUNTS", label: "Untagged accounts", kind: "text" },
  { suffix: "CURRENT-BALANCE", label: "Current balance", kind: "amount" },
  { suffix: "SANCTIONED-AMOUNT", label: "Sanctioned amount", kind: "amount" },
  { suffix: "DISBURSED-AMOUNT", label: "Disbursed amount", kind: "amount" },
  { suffix: "OVERDUE-AMOUNT", label: "Overdue amount", kind: "amount" },
];

const periodText = (years: string, months: string): string => {
  const parts: string[] = [];
  if (years && Number(years) > 0) parts.push(`${years} yr`);
  if (months && Number(months) > 0) parts.push(`${months} mo`);
  return parts.join(" ") || "0 mo";
};

const readSummaryGroup = (
  value: unknown,
  prefix: string,
  title: string,
): ReportSummaryGroup | null => {
  const record = asRecord(value);
  if (!record) return null;
  const fields: ReportSummaryField[] = [];
  for (const meta of ACCOUNT_SUMMARY_FIELDS) {
    const raw = asText(record[`${prefix}${meta.suffix}`]);
    if (!raw) continue;
    fields.push({
      label: meta.label,
      value: meta.kind === "amount" ? crifAmount(raw) : raw,
      kind: meta.kind,
    });
  }
  return fields.length ? { title, fields } : null;
};

const readAccountSummary = (report: Record<string, unknown>): ReportSummaryGroup[] => {
  const summary = asRecord(report["ACCOUNTS-SUMMARY"]);
  if (!summary) return [];
  const groups: ReportSummaryGroup[] = [];

  const derived = asRecord(summary["DERIVED-ATTRIBUTES"]);
  if (derived) {
    const fields: ReportSummaryField[] = [];
    const inquiries = firstText(derived, ["INQURIES-IN-LAST-SIX-MONTHS"]);
    if (inquiries) fields.push({ label: "Inquiries in last six months", value: inquiries });
    const creditYears = firstText(derived, ["LENGTH-OF-CREDIT-HISTORY-YEAR"]);
    const creditMonths = firstText(derived, ["LENGTH-OF-CREDIT-HISTORY-MONTH"]);
    if (creditYears || creditMonths) {
      fields.push({ label: "Length of credit history", value: periodText(creditYears, creditMonths) });
    }
    const ageYears = firstText(derived, ["AVERAGE-ACCOUNT-AGE-YEAR"]);
    const ageMonths = firstText(derived, ["AVERAGE-ACCOUNT-AGE-MONTH"]);
    if (ageYears || ageMonths) {
      fields.push({ label: "Average account age", value: periodText(ageYears, ageMonths) });
    }
    const newAccounts = firstText(derived, ["NEW-ACCOUNTS-IN-LAST-SIX-MONTHS"]);
    if (newAccounts) fields.push({ label: "New accounts in last six months", value: newAccounts });
    const delinquent = firstText(derived, ["NEW-DELINQ-ACCOUNT-IN-LAST-SIX-MONTHS"]);
    if (delinquent) fields.push({ label: "New delinquent accounts in last six months", value: delinquent });
    if (fields.length) groups.push({ title: "Derived attributes", fields });
  }

  const primary = readSummaryGroup(summary["PRIMARY-ACCOUNTS-SUMMARY"], "PRIMARY-", "Primary accounts");
  if (primary) groups.push(primary);
  const secondary = readSummaryGroup(summary["SECONDARY-ACCOUNTS-SUMMARY"], "SECONDARY-", "Secondary accounts");
  if (secondary) groups.push(secondary);
  return groups;
};

const readScoreHistory = (report: Record<string, unknown>): ReportScorePoint[] => {
  const trends = asRecord(report.TRENDS);
  if (!trends) return [];
  const dates = asText(trends.DATES).split("|");
  const values = asText(trends.VALUES).split("|");
  const points: ReportScorePoint[] = [];
  dates.forEach((date, index) => {
    const cleanDate = date.trim();
    const value = (values[index] ?? "").trim();
    const score = Number(value);
    if (!cleanDate || !value || !Number.isFinite(score) || score < 300) return;
    points.push({ date: crifDate(cleanDate), value });
  });
  return points;
};

const readFactors = (scoreRecord: Record<string, unknown> | null): ReportFactor[] =>
  firstText(scoreRecord, ["SCORE-FACTORS"])
    .split("|")
    .map((code) => code.trim())
    .filter(Boolean)
    .map((code) => ({ title: `Factor code ${code}`, detail: "" }));

const uniqueVariationValues = (report: Record<string, unknown>, key: string): string[] => {
  const block = asRecord(asRecord(report["PERSONAL-INFO-VARIATION"])?.[key]);
  return recordList(block?.VARIATION)
    .map((item) => firstText(item, ["VALUE"]))
    .filter(Boolean);
};

const readEmails = (request: Record<string, unknown> | null, report: Record<string, unknown>): string[] => {
  const candidates = [
    firstText(request, ["EMAIL-1", "EMAIL-2", "EMAIL-3"]),
    ...uniqueVariationValues(report, "EMAIL-VARIATIONS"),
  ];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of candidates) {
    const email = raw.trim();
    if (!email) continue;
    const key = email.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(email);
  }
  return out;
};

const readPhones = (
  request: Record<string, unknown> | null,
  report: Record<string, unknown>,
  fallbackMobile: string,
): string[] => {
  const candidates = [
    firstText(request, ["PHONE-1", "PHONE-2", "PHONE-3"]) || fallbackMobile,
    ...uniqueVariationValues(report, "PHONE-NUMBER-VARIATIONS"),
  ];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of candidates) {
    const cleaned = raw.replace(/\s+/g, " ").trim();
    const digits = cleaned.replace(/\D/g, "");
    if (digits.length < 8) continue;
    const canonical = digits.length > 10 && digits.startsWith("91") ? digits.slice(-10) : digits;
    if (seen.has(canonical)) continue;
    seen.add(canonical);
    out.push(cleaned);
  }
  return out;
};

const readEmployment = (report: Record<string, unknown>) => {
  const block = asRecord(report["EMPLOYMENT-DETAILS"]);
  const entries = recordList(block?.["EMPLOYMENT-DETAIL"]);
  const latest = [...entries].sort((left, right) =>
    crifDate(firstText(right, ["DATE-REPORTED"])).localeCompare(crifDate(firstText(left, ["DATE-REPORTED"]))),
  )[0];
  return {
    occupation: firstText(latest, ["OCCUPATION"]),
    reportedDate: crifDate(firstText(latest, ["DATE-REPORTED"])),
  };
};

export const isCrifReport = (reportData: unknown): boolean => readCrifReport(reportData) !== null;

export const mapCrifReport = (reportData: unknown): CreditReportDetails | null => {
  const root = asRecord(reportData);
  const data = asRecord(root?.data);
  const report = readCrifReport(reportData);
  if (!root || !data || !report) return null;

  const request = asRecord(report.REQUEST);
  const header = asRecord(report.HEADER);
  const scores = asRecord(report.SCORES);
  const scoreRecord = asRecord(scores?.SCORE) ?? recordList(scores?.SCORE)[0] ?? null;
  const employment = readEmployment(report);
  const tradeLines = readTradeLines(report);
  const occupation = employment.occupation;

  return {
    reportId: firstText(header, ["REPORT-ID"]),
    batchId: firstText(header, ["BATCH-ID"]),
    reportStatus: firstText(header, ["STATUS"]),
    requestedOn: crifDate(firstText(header, ["DATE-OF-REQUEST"])),
    issuedOn: crifDate(firstText(header, ["DATE-OF-ISSUE"])),
    scoreHistory: readScoreHistory(report),
    accountSummary: readAccountSummary(report),
    fullName: firstText(request, ["NAME"]) || asText(data.name),
    dateOfBirth: crifDate(
      firstText(request, ["DOB"]) || uniqueVariationValues(report, "DATE-OF-BIRTH-VARIATIONS")[0] || "",
    ),
    gender: firstText(request, ["GENDER"]),
    pan: firstText(request, ["PAN"]) || uniqueVariationValues(report, "PAN-VARIATIONS")[0] || "",
    ckycId: "",
    emails: readEmails(request, report),
    phones: readPhones(request, report, asText(data.mobile)),
    addresses: readAddresses(request, report),
    occupation,
    occupationCode: "",
    employerName: "",
    employmentReportedDate: employment.reportedDate,
    scoreValue: firstText(scoreRecord, ["SCORE-VALUE"]),
    scoreName: firstText(scoreRecord, ["SCORE-TYPE"]),
    factors: readFactors(scoreRecord),
    tradeLines,
    inquiries: readInquiries(report),
    htmlUrl: "",
    pdfLink: asText(data.credit_report_link),
    generatedAt: asText(root.timestamp),
  };
};
