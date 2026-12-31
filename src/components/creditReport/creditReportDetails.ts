import { asRecord, asText } from "../../utils/objects";

interface ReportAddress {
  line: string;
  pincode: string;
  region: string;
  reportedDate: string;
}

export interface ReportFactor {
  title: string;
  detail: string;
}

interface ReportPaymentMonth {
  date: string;
  status: string;
}

export interface ReportTradeLine {
  creditorName: string;
  accountNumber: string;
  accountTypeCode: string;
  accountTypeLabel: string;
  status: string;
  dateOpened: string;
  dateClosed: string;
  dateLastPayment: string;
  dateReported: string;
  highBalance: string;
  currentBalance: string;
  emiAmount: string;
  amountPastDue: string;
  creditLimit: string;
  interestRate: string;
  tenureMonths: string;
  actualPaymentAmount: string;
  paymentHistory: ReportPaymentMonth[];
}

export interface ReportInquiry {
  date: string;
  subscriberName: string;
  amount: string;
  inquiryType: string;
  controlNumber: string;
}

export interface CreditReportDetails {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  pan: string;
  emails: string[];
  phones: string[];
  addresses: ReportAddress[];
  occupation: string;
  employerName: string;
  employmentReportedDate: string;
  scoreValue: string;
  scoreName: string;
  factors: ReportFactor[];
  tradeLines: ReportTradeLine[];
  inquiries: ReportInquiry[];
  htmlUrl: string;
  pdfLink: string;
  generatedAt: string;
}

const asList = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : value == null ? [] : [value];

const stripPrefix = (text: string): string => text.replace(/^(explain|factor)\s*:\s*/i, "").trim();

const recordList = (value: unknown): Record<string, unknown>[] =>
  asList(value)
    .map((item) => asRecord(item))
    .filter((item): item is Record<string, unknown> => item !== null);

/** Every object inside the response, in breadth-first order. */
const allRecords = (root: unknown): Record<string, unknown>[] => {
  const found: Record<string, unknown>[] = [];
  const queue: unknown[] = [root];
  const seen = new Set<unknown>();
  for (let index = 0; index < queue.length; index += 1) {
    const current = queue[index];
    if (current === null || typeof current !== "object" || seen.has(current)) continue;
    seen.add(current);
    if (Array.isArray(current)) {
      queue.push(...current);
      continue;
    }
    const record = current as Record<string, unknown>;
    found.push(record);
    for (const value of Object.values(record)) {
      if (value !== null && typeof value === "object") queue.push(value);
    }
  }
  return found;
};

/** First non-empty text stored under any of the given keys, at any depth. */
const searchText = (records: readonly Record<string, unknown>[], keys: readonly string[]): string => {
  for (const key of keys) {
    for (const record of records) {
      const text = asText(record[key]);
      if (text) return text;
    }
  }
  return "";
};

/** Every value stored under any of the given keys, at any depth. */
const searchValues = (
  records: readonly Record<string, unknown>[],
  keys: readonly string[],
): unknown[] => {
  const values: unknown[] = [];
  for (const key of keys) {
    for (const record of records) {
      if (key in record) values.push(...asList(record[key]));
    }
  }
  return values;
};

const firstText = (value: unknown, keys: readonly string[]): string => {
  const record = asRecord(value);
  if (!record) return "";
  for (const key of keys) {
    const text = asText(record[key]);
    if (text) return text;
  }
  return "";
};

const normalizeTextList = (values: readonly unknown[], keys: readonly string[]): string[] => {
  const out: string[] = [];
  for (const value of values) {
    const text = typeof value === "string" || typeof value === "number"
      ? asText(value)
      : firstText(value, keys);
    if (text && !out.includes(text)) out.push(text);
  }
  return out;
};

const readCibilReport = (reportData: unknown): Record<string, unknown> | null => {
  const root = asRecord(reportData);
  const data = asRecord(root?.data);
  const cibil = asRecord(data?.cibilData);
  const response = asRecord(cibil?.GetCustomerAssetsResponse);
  const success = asRecord(response?.GetCustomerAssetsSuccess);
  const asset = asRecord(success?.Asset);
  return asRecord(asset?.TrueLinkCreditReport);
};

const textAt = (record: Record<string, unknown> | null, ...path: string[]): string => {
  let current: unknown = record;
  for (const key of path) current = asRecord(current)?.[key];
  return asText(current);
};

const readFactorText = (texts: readonly unknown[]): string => {
  const cleaned = texts.map((entry) => asText(entry)).filter(Boolean);
  const explain = cleaned.find((entry) => /^explain\s*:/i.test(entry)) ?? cleaned[0] ?? "";
  return stripPrefix(explain);
};

const readPaymentHistory = (line: Record<string, unknown>, records: readonly Record<string, unknown>[]): ReportPaymentMonth[] => {
  const granted = asRecord(line.GrantedTrade);
  const history = asRecord(granted?.PayStatusHistory);
  const direct = history?.MonthlyPayStatus;
  const source = direct !== undefined && asList(direct).length > 0
    ? direct
    : searchValues(records, ["paymentHistory", "MonthlyPayStatus", "paymentStatusHistory", "payStatusHistory"]);
  const months: ReportPaymentMonth[] = [];
  for (const item of asList(source)) {
    if (typeof item === "string" || typeof item === "number") {
      months.push({ date: "", status: asText(item) });
      continue;
    }
    const record = asRecord(item);
    if (!record) continue;
    const date = firstText(record, ["date", "month", "paymentDate", "reportedDate"]);
    const status = firstText(record, ["status", "code", "value", "paymentStatus"]);
    if (date || status) months.push({ date, status });
  }
  return months;
};

const readTradeLines = (
  report: Record<string, unknown> | null,
  records: readonly Record<string, unknown>[],
): ReportTradeLine[] => {
  const sources = report?.TradeLinePartition !== undefined
    ? asList(report.TradeLinePartition).map((item) => {
      const partition = asRecord(item);
      const line = asRecord(partition?.Tradeline) ?? partition;
      return { line: line ?? {}, partition: partition ?? {} };
    })
    : searchValues(records, ["tradeLines", "tradelines", "accounts", "creditAccounts", "TradeLinePartition", "loans"])
      .map((item) => {
        const record = asRecord(item) ?? {};
        const line = asRecord(record.Tradeline) ?? record;
        return { line, partition: record };
      });

  return sources.map(({ line, partition }) => {
    const granted = asRecord(line.GrantedTrade);
    const dateClosed = firstText(line, ["dateClosed", "closedDate", "closureDate"]);
    const statusFromApi = firstText(line, ["status", "accountStatus", "accountState"]);
    const typeCode = firstText(line, ["accountTypeSymbol", "accountTypeCode", "typeCode"])
      || firstText(partition, ["accountTypeSymbol", "accountTypeCode", "typeCode"]);
    return {
      creditorName: firstText(line, ["creditorName", "lenderName", "institution", "memberName", "bankName", "subscriberName"]),
      accountNumber: firstText(line, ["accountNumber", "accountNo", "loanAccountNumber", "account_number"]),
      accountTypeCode: typeCode,
      accountTypeLabel: firstText(line, ["accountTypeDescription", "accountType", "type", "facility"])
        || firstText(partition, ["accountTypeDescription", "accountType", "type"]),
      status: statusFromApi || (dateClosed ? "Closed" : firstText(line, ["dateOpened", "openedDate", "openDate", "sanctionDate"]) ? "Open" : ""),
      dateOpened: firstText(line, ["dateOpened", "openedDate", "openDate", "sanctionDate"]),
      dateClosed,
      dateLastPayment: firstText(line, ["dateLastPayment", "lastPaymentDate"])
        || firstText(granted, ["dateLastPayment"]),
      dateReported: firstText(line, ["dateReported", "reportedDate"]),
      highBalance: firstText(line, ["highBalance", "highCreditAmount", "sanctionedAmount"]),
      currentBalance: firstText(line, ["currentBalance", "balance", "outstandingAmount"]),
      emiAmount: firstText(granted, ["EMIAmount", "emiAmount", "emi"])
        || firstText(line, ["EMIAmount", "emiAmount", "emi"]),
      amountPastDue: firstText(line, ["amountPastDue", "overdueAmount"])
        || firstText(granted, ["amountPastDue", "overdueAmount"]),
      creditLimit: firstText(granted, ["CreditLimit", "creditLimit"])
        || firstText(line, ["CreditLimit", "creditLimit"]),
      interestRate: firstText(line, ["interestRate", "rateOfInterest"])
        || firstText(granted, ["interestRate", "rateOfInterest"]),
      tenureMonths: firstText(line, ["tenureMonths", "termMonths", "tenure"])
        || firstText(granted, ["termMonths", "tenureMonths"]),
      actualPaymentAmount: firstText(line, ["actualPaymentAmount", "lastPaymentAmount"])
        || firstText(granted, ["actualPaymentAmount"]),
      paymentHistory: readPaymentHistory(line, records),
    };
  }).filter((line) => line.creditorName || line.accountNumber);
};

const readInquiries = (
  report: Record<string, unknown> | null,
  records: readonly Record<string, unknown>[],
): ReportInquiry[] => {
  const raw = report?.InquiryPartition !== undefined
    ? asList(report.InquiryPartition).map((item) => asRecord(item)?.Inquiry ?? asRecord(item) ?? {})
    : searchValues(records, ["inquiries", "enquiries", "InquiryPartition", "creditEnquiries"])
      .map((item) => asRecord(item)?.Inquiry ?? asRecord(item) ?? {});

  return raw.map((inquiry) => ({
    date: firstText(inquiry, ["inquiryDate", "date", "enquiryDate"]),
    subscriberName: firstText(inquiry, ["subscriberName", "lenderName", "memberName", "institution", "name"]),
    amount: firstText(inquiry, ["amount", "inquiryAmount"]),
    inquiryType: firstText(inquiry, ["inquiryType", "purpose", "type"]),
    controlNumber: firstText(inquiry, ["enqControlNum", "controlNumber", "referenceNumber"]),
  })).filter((inquiry) => inquiry.subscriberName || inquiry.date);
};

const readAddresses = (
  borrower: Record<string, unknown> | null,
  records: readonly Record<string, unknown>[],
): ReportAddress[] => {
  const fromBorrower = recordList(borrower?.BorrowerAddress).map((item) => ({ item, address: asRecord(item.CreditAddress) }));
  const sources = fromBorrower.length > 0
    ? fromBorrower
    : searchValues(records, ["addresses", "address", "addressList"]).map((value) => {
      const item = asRecord(value) ?? {};
      return { item, address: asRecord(value) ?? {} };
    });
  return sources.map(({ item, address }) => ({
    line: firstText(address, ["StreetAddress", "streetAddress", "line1", "addressLine", "address", "fullAddress"])
      || [firstText(address, ["building", "locality"]), firstText(address, ["City", "city"]), firstText(address, ["State", "state"])]
        .filter(Boolean)
        .join(", "),
    pincode: firstText(address, ["PostalCode", "pincode", "pinCode", "postalCode", "zipCode"]),
    region: firstText(address, ["Region", "region", "state", "State"]),
    reportedDate: firstText(item, ["dateReported", "reportedDate", "reportedOn"]),
  })).filter((address) => address.line || address.pincode);
};

const readFactors = (
  creditScore: Record<string, unknown> | null,
  records: readonly Record<string, unknown>[],
): ReportFactor[] => {
  const fromCibil = recordList(creditScore?.CreditScoreFactor).map((item, index) => {
    const detail = readFactorText(asList(item.FactorText));
    const code = asText(item.bureauCode);
    return {
      title: code ? `Factor code ${code}` : `Factor ${index + 1}`,
      detail,
    };
  });
  const generic = searchValues(records, ["creditScoreFactors", "scoreFactors", "factors", "CreditScoreFactor", "adverseFactors"])
    .map((item, index) => {
      if (typeof item === "string") return { title: `Factor ${index + 1}`, detail: stripPrefix(item) };
      const record = asRecord(item);
      if (!record) return null;
      const detail = readFactorText(asList(record.FactorText))
        || firstText(record, ["text", "description", "detail", "reason", "factorText", "factor"]);
      const code = firstText(record, ["bureauCode", "factorCode", "code"]);
      return { title: code ? `Factor code ${code}` : `Factor ${index + 1}`, detail };
    })
    .filter((factor): factor is ReportFactor => Boolean(factor && factor.detail));
  return (fromCibil.filter((factor) => factor.detail).length > 0 ? fromCibil : generic)
    .filter((factor) => factor.detail);
};

/** Reads the useful parts of a bureau report. Accepts CIBIL, CRIF-like and partial response shapes. */
export const extractCreditReportDetails = (reportData: unknown): CreditReportDetails | null => {
  if (reportData === null || typeof reportData !== "object") return null;

  const records = allRecords(reportData);
  const report = readCibilReport(reportData);
  const borrower = asRecord(report?.Borrower);
  const creditScore = asRecord(borrower?.CreditScore);
  const employer = asRecord(borrower?.Employer);

  const nameParts = asRecord(asRecord(borrower?.BorrowerName)?.Name);
  const cibilName = [asText(nameParts?.Forename), asText(nameParts?.Surname)].filter(Boolean).join(" ");
  const firstLast = [searchText(records, ["firstName"]), searchText(records, ["lastName"])]
    .filter(Boolean)
    .join(" ");
  const fullName = cibilName
    || searchText(records, ["fullName", "consumerName", "applicantName", "customerName", "borrowerName"])
    || firstLast;

  const identifiers = recordList(asRecord(borrower?.IdentifierPartition)?.Identifier);
  const cibilPan = asText(
    asRecord(identifiers.find((item) => asText(asRecord(item.ID)?.IdentifierName).toLowerCase() === "taxid")?.ID)?.Id,
  );

  const cibilEmails = recordList(borrower?.EmailAddress).map((item) => asText(item.Email)).filter(Boolean);
  const genericEmails = normalizeTextList(
    searchValues(records, ["emails", "emailAddresses", "EmailAddress"]),
    ["Email", "email", "emailAddress", "address"],
  );
  const emailText = searchText(records, ["email", "emailAddress"]);
  const emails = cibilEmails.length > 0
    ? cibilEmails
    : genericEmails.length > 0
      ? genericEmails
      : emailText ? [emailText] : [];

  const cibilPhones = recordList(borrower?.BorrowerTelephone)
    .map((item) => asText(asRecord(item.PhoneNumber)?.Number))
    .filter(Boolean);
  const genericPhones = normalizeTextList(
    searchValues(records, ["phones", "phoneNumbers", "mobileNumbers", "BorrowerTelephone", "PhoneNumber"]),
    ["Number", "number", "phone", "mobile", "phoneNumber", "mobileNumber"],
  );
  const phoneText = searchText(records, ["mobile", "phone", "phoneNumber", "mobileNumber"]);
  const phones = cibilPhones.length > 0
    ? cibilPhones
    : genericPhones.length > 0
      ? genericPhones
      : phoneText ? [phoneText] : [];

  const addresses = readAddresses(borrower, records);
  const occupation = textAt(employer, "OccupationCode", "description")
    || searchText(records, ["occupation", "occupationDescription", "occupationType"]);
  const employerName = asText(employer?.name)
    || searchText(records, ["employerName", "employer", "employerCompanyName"]);
  const employmentReportedDate = asText(employer?.dateReported)
    || searchText(records, ["employmentReportedDate", "employerReportedDate"]);

  const scoreValue = asText(creditScore?.riskScore)
    || searchText(records, ["riskScore", "score", "creditScore", "scoreValue"]);
  const scoreName = textAt(creditScore, "CreditScoreModel", "scoreName")
    || searchText(records, ["scoreName", "scoreModel", "modelName"]);

  return {
    fullName,
    dateOfBirth: textAt(borrower, "Birth", "date")
      || searchText(records, ["dateOfBirth", "dob", "birthDate", "birthDateString"]),
    gender: asText(borrower?.Gender) || searchText(records, ["gender"]),
    pan: cibilPan || searchText(records, ["pan", "panNumber", "PAN", "taxId", "taxIdentifier"]),
    emails,
    phones,
    addresses,
    occupation,
    employerName,
    employmentReportedDate,
    scoreValue,
    scoreName,
    factors: readFactors(creditScore, records),
    tradeLines: readTradeLines(report, records),
    inquiries: readInquiries(report, records),
    htmlUrl: searchText(records, ["htmlUrl", "reportHtmlUrl", "htmlReportUrl"]),
    pdfLink: searchText(records, ["credit_report_link", "pdfUrl", "reportPdfUrl", "creditReportLink"]),
    generatedAt: textAt(asRecord(reportData), "timestamp")
      || searchText(records, ["timestamp", "checkedAt", "generatedAt"]),
  };
};
