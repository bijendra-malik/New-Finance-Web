import { asRecord, asText } from "../../../utils/objects";
import type {
  CreditReportDetails,
  ReportAddress,
  ReportFactor,
  ReportInquiry,
  ReportPaymentMonth,
  ReportTradeLine,
} from "./reportTypes";
import {
  ACCOUNT_CONDITION_NAMES,
  ADDRESS_TYPE_NAMES,
  COLLATERAL_TYPE_NAMES,
  PAYMENT_FREQUENCY_NAMES,
  RESIDENCE_CODE_NAMES,
  accountTypeName,
  codedName,
  ownershipName,
} from "./reportCodes";
import {
  allRecords,
  asList,
  firstText,
  normalizeTextList,
  readFactorText,
  recordList,
  searchText,
  searchValues,
  textAt,
} from "./reportRecordUtils";

interface CibilEnvelope {
  response: Record<string, unknown> | null;
  asset: Record<string, unknown> | null;
  report: Record<string, unknown> | null;
}

const readCibilEnvelope = (reportData: unknown): CibilEnvelope => {
  const root = asRecord(reportData);
  const data = asRecord(root?.data);
  const cibil = asRecord(data?.cibilData);
  const response = asRecord(cibil?.GetCustomerAssetsResponse);
  const success = asRecord(response?.GetCustomerAssetsSuccess);
  const asset = asRecord(success?.Asset);
  const report = asRecord(asset?.TrueLinkCreditReport);
  return { response, asset, report };
};

const stripCibilSentinel = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const num = Number(trimmed);
  if (Number.isFinite(num) && num < 0) return "";
  return trimmed;
};

const canonicalPhone = (value: string): string => {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
};

const dedupePhones = (values: string[]): string[] => {
  const byCanonical = new Map<string, string>();
  for (const raw of values) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const key = canonicalPhone(trimmed);
    if (!key) continue;
    const existing = byCanonical.get(key);
    if (!existing || (trimmed.length === 10 && existing.length > 10)) {
      byCanonical.set(key, trimmed);
    }
  }
  return [...byCanonical.values()];
};

const normalizeAccountNumber = (value: string): string => value.replace(/\s+/g, "").toUpperCase();

const decodeOriginalRecords = (
  report: Record<string, unknown> | null,
  records: readonly Record<string, unknown>[],
): Record<string, unknown>[] => {
  const encoded = textAt(asRecord(report?.Sources), "Source", "OriginalData")
    || searchText(records, ["OriginalData"]);
  if (!encoded) return [];
  try {
    const binary = atob(encoded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const text = new TextDecoder().decode(bytes);
    return allRecords(JSON.parse(text) as unknown);
  } catch {
    return [];
  }
};

const ownershipByAccount = (
  report: Record<string, unknown> | null,
  records: readonly Record<string, unknown>[],
): Map<string, string> => {
  const map = new Map<string, string>();
  for (const record of decodeOriginalRecords(report, records)) {
    const accountNumber = firstText(record, ["accountNumber", "accountNo", "loanAccountNumber"]);
    const ownership = firstText(record, ["ownershipIndicator", "ownership", "ownershipType", "ownershipCode", "ownershipDescription"]);
    if (accountNumber && ownership) map.set(normalizeAccountNumber(accountNumber), ownership);
  }
  return map;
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

  const ownership = ownershipByAccount(report, records);

  return sources.map(({ line, partition }) => {
    const granted = asRecord(line.GrantedTrade);
    const dateClosed = firstText(line, ["dateClosed", "closedDate", "closureDate"]);
    const statusFromApi = firstText(line, ["status", "accountStatus", "accountState"]);
    const typeCode = firstText(line, ["accountTypeSymbol", "accountTypeCode", "typeCode"])
      || firstText(partition, ["accountTypeSymbol", "accountTypeCode", "typeCode"]);
    const accountNumber = firstText(line, ["accountNumber", "accountNo", "loanAccountNumber", "account_number"]);
    const rawTypeLabel = firstText(line, ["accountTypeDescription", "accountTypeName", "accountType", "type", "facility"])
      || firstText(partition, ["accountTypeDescription", "accountTypeName", "accountType", "type"]);
    const ownershipValue = firstText(line, ["ownershipIndicator", "ownership", "ownershipType", "ownershipCode", "ownershipDescription"])
      || firstText(partition, ["ownershipIndicator", "ownership", "ownershipType", "ownershipCode", "ownershipDescription"])
      || ownership.get(normalizeAccountNumber(accountNumber))
      || "";
    const paymentFrequencyValue = asText(asRecord(granted?.PaymentFrequency)?.symbol)
      || firstText(granted, ["paymentFrequency", "PaymentFrequency"])
      || firstText(line, ["paymentFrequency"]);
    const collateralTypeValue = asText(asRecord(granted?.CollateralType)?.symbol)
      || firstText(granted, ["collateralType", "CollateralType"]);
    const collateralValue = stripCibilSentinel(
      firstText(granted, ["collateral", "collateralValue", "securityValue"])
      || firstText(line, ["collateral", "collateralValue", "securityValue"]),
    );
    const accountConditionValue = asText(asRecord(line.AccountCondition)?.symbol)
      || firstText(line, ["creditFacilityStatus", "writtenOffSettledStatus"]);
    return {
      creditorName: firstText(line, ["creditorName", "lenderName", "institution", "memberName", "bankName", "subscriberName"]),
      accountNumber,
      accountTypeCode: typeCode,
      accountTypeLabel: rawTypeLabel
        ? (accountTypeName(rawTypeLabel) || rawTypeLabel)
        : accountTypeName(typeCode),
      ownership: ownershipName(ownershipValue),
      ownershipCode: /^\d+$/.test(ownershipValue.trim()) ? ownershipValue.trim() : "",
      status: statusFromApi || (dateClosed ? "Closed" : firstText(line, ["dateOpened", "openedDate", "openDate", "sanctionDate"]) ? "Open" : ""),
      subscriberCode: firstText(line, ["subscriberCode", "memberCode", "subscriberNumber"]),
      statusDate: firstText(line, ["dateAccountStatus", "accountStatusDate"]),
      dateOpened: firstText(line, ["dateOpened", "openedDate", "openDate", "sanctionDate"]),
      dateClosed,
      dateLastPayment: firstText(line, ["dateLastPayment", "lastPaymentDate"])
        || firstText(granted, ["dateLastPayment"]),
      dateReported: firstText(line, ["dateReported", "reportedDate"]),
      highBalance: stripCibilSentinel(firstText(line, ["highBalance", "highCreditAmount", "sanctionedAmount"])),
      currentBalance: firstText(line, ["currentBalance", "balance", "outstandingAmount"]),
      emiAmount: stripCibilSentinel(
        firstText(granted, ["EMIAmount", "emiAmount", "emi"])
        || firstText(line, ["EMIAmount", "emiAmount", "emi"]),
      ),
      amountPastDue: stripCibilSentinel(
        firstText(line, ["amountPastDue", "overdueAmount"])
        || firstText(granted, ["amountPastDue", "overdueAmount"]),
      ),
      creditLimit: stripCibilSentinel(
        firstText(granted, ["CreditLimit", "creditLimit"])
        || firstText(line, ["CreditLimit", "creditLimit"]),
      ),
      interestRate: stripCibilSentinel(
        firstText(line, ["interestRate", "rateOfInterest"])
        || firstText(granted, ["interestRate", "rateOfInterest"]),
      ),
      tenureMonths: stripCibilSentinel(
        firstText(line, ["tenureMonths", "termMonths", "tenure"])
        || firstText(granted, ["termMonths", "tenureMonths"]),
      ),
      actualPaymentAmount: stripCibilSentinel(
        firstText(line, ["actualPaymentAmount", "lastPaymentAmount"])
        || firstText(granted, ["actualPaymentAmount"]),
      ),
      paymentFrequency: codedName(paymentFrequencyValue, PAYMENT_FREQUENCY_NAMES),
      paymentFrequencyCode: /^\d+$/.test(paymentFrequencyValue.trim()) ? paymentFrequencyValue.trim() : "",
      cashLimit: stripCibilSentinel(firstText(granted, ["CashLimit", "cashLimit"])),
      settlementAmount: stripCibilSentinel(
        firstText(line, ["settlementAmount", "settledAmount"])
        || firstText(granted, ["settlementAmount", "settledAmount"]),
      ),
      writtenOffTotal: stripCibilSentinel(firstText(line, ["writtenOffAmtTotal", "writtenOffAmount", "writtenOffTotal"])),
      writtenOffPrincipal: stripCibilSentinel(firstText(line, ["writtenOffPrincipal", "writtenOffAmtPrincipal"])),
      securityType: codedName(collateralTypeValue, COLLATERAL_TYPE_NAMES),
      securityValue: collateralValue,
      writtenOffSettledStatus: codedName(accountConditionValue, ACCOUNT_CONDITION_NAMES),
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

  return raw.map((inquiry) => {
    const inquiryType = firstText(inquiry, ["inquiryType", "purpose", "type"]);
    const isCode = /^\d+$/.test(inquiryType.trim());
    return {
      date: firstText(inquiry, ["inquiryDate", "date", "enquiryDate"]),
      subscriberName: firstText(inquiry, ["subscriberName", "lenderName", "memberName", "institution", "name"]),
      amount: firstText(inquiry, ["amount", "inquiryAmount"]),
      inquiryType,
      purpose: isCode ? accountTypeName(inquiryType) : inquiryType,
      purposeCode: isCode ? inquiryType.trim() : "",
      controlNumber: firstText(inquiry, ["enqControlNum", "controlNumber", "referenceNumber"]),
    };
  }).filter((inquiry) => inquiry.subscriberName || inquiry.date);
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
  return sources.map(({ item, address }) => {
    const addressTypeValue =
      firstText(asRecord(item.Dwelling), ["symbol", "description"])
      || firstText(item, ["addressCategory", "addressType", "dwelling"])
      || firstText(address, ["AddressType", "addressCategory", "addressType"]);
    const residenceCodeValue =
      firstText(asRecord(item.Ownership), ["symbol", "description"])
      || firstText(item, ["residenceCode", "residence", "ownershipCode"])
      || firstText(address, ["ResidenceCode", "residenceCode"]);
    return {
      line: firstText(address, ["StreetAddress", "streetAddress", "line1", "addressLine", "address", "fullAddress"])
        || [firstText(address, ["building", "locality"]), firstText(address, ["City", "city"]), firstText(address, ["State", "state"])]
          .filter(Boolean)
          .join(", "),
      addressType: codedName(addressTypeValue, ADDRESS_TYPE_NAMES),
      addressTypeCode: /^\d+$/.test(addressTypeValue.trim()) ? addressTypeValue.trim() : "",
      residenceCode: codedName(residenceCodeValue, RESIDENCE_CODE_NAMES),
      residenceCodeCode: /^\d+$/.test(residenceCodeValue.trim()) ? residenceCodeValue.trim() : "",
      reportedBy: firstText(asRecord(item.Origin), ["symbol", "description"])
        || firstText(item, ["reportedBy", "origin", "memberName", "subscriberName"]),
      pincode: firstText(address, ["PostalCode", "pincode", "pinCode", "postalCode", "zipCode"]),
      region: firstText(address, ["Region", "region", "state", "State"]),
      reportedDate: firstText(item, ["dateReported", "reportedDate", "reportedOn"]),
    };
  }).filter((address) => address.line || address.pincode);
};

const isPlaceholderFactor = (code: string, detail: string): boolean =>
  code.trim() === "00" || /no valid factors/i.test(detail);

const readFactors = (
  creditScore: Record<string, unknown> | null,
  records: readonly Record<string, unknown>[],
): ReportFactor[] => {
  const fromCibil = recordList(creditScore?.CreditScoreFactor)
    .map((item, index) => {
      const detail = readFactorText(asList(item.FactorText));
      const code = asText(item.bureauCode);
      if (isPlaceholderFactor(code, detail)) return null;
      return {
        title: code ? `Factor code ${code}` : `Factor ${index + 1}`,
        detail,
      };
    })
    .filter((factor): factor is ReportFactor => Boolean(factor && factor.detail));
  const generic = searchValues(records, ["creditScoreFactors", "scoreFactors", "factors", "CreditScoreFactor", "adverseFactors"])
    .map((item, index) => {
      if (typeof item === "string") {
        const detail = readFactorText([item]);
        if (isPlaceholderFactor("", detail)) return null;
        return { title: `Factor ${index + 1}`, detail };
      }
      const record = asRecord(item);
      if (!record) return null;
      const detail = readFactorText(asList(record.FactorText))
        || firstText(record, ["text", "description", "detail", "reason", "factorText", "factor"]);
      const code = firstText(record, ["bureauCode", "factorCode", "code"]);
      if (isPlaceholderFactor(code, detail)) return null;
      return { title: code ? `Factor code ${code}` : `Factor ${index + 1}`, detail };
    })
    .filter((factor): factor is ReportFactor => Boolean(factor && factor.detail));
  return fromCibil.length > 0 ? fromCibil : generic;
};

export const mapCibilReport = (reportData: unknown): CreditReportDetails | null => {
  if (reportData === null || typeof reportData !== "object") return null;

  const records = allRecords(reportData);
  const { response, asset, report } = readCibilEnvelope(reportData);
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
  const identifierValue = (name: string): string =>
    asText(
      asRecord(identifiers.find((item) => asText(asRecord(item.ID)?.IdentifierName).toLowerCase() === name)?.ID)?.Id,
    );
  const cibilPan = identifierValue("taxid");
  const ckycId = identifierValue("ckycid")
    || searchText(records, ["ckycId", "ckycNumber", "CKYC"]);
  const voterId = identifierValue("voterid");
  const socialId = identifierValue("socialid");

  const cibilEmails = [...new Set(recordList(borrower?.EmailAddress).map((item) => asText(item.Email)).filter(Boolean))];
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

  const cibilPhones = dedupePhones(
    recordList(borrower?.BorrowerTelephone)
      .map((item) => asText(asRecord(item.PhoneNumber)?.Number))
      .filter(Boolean),
  );
  const genericPhones = dedupePhones(normalizeTextList(
    searchValues(records, ["phones", "phoneNumbers", "mobileNumbers", "BorrowerTelephone", "PhoneNumber"]),
    ["Number", "number", "phone", "mobile", "phoneNumber", "mobileNumber"],
  ));
  const phoneText = searchText(records, ["mobile", "phone", "phoneNumber", "mobileNumber"]);
  const phones = cibilPhones.length > 0
    ? cibilPhones
    : genericPhones.length > 0
      ? genericPhones
      : phoneText ? [phoneText] : [];

  const addresses = readAddresses(borrower, records);
  const occupation = textAt(employer, "OccupationCode", "description")
    || searchText(records, ["occupation", "occupationDescription", "occupationType"]);
  const occupationCode = asText(asRecord(employer?.OccupationCode)?.symbol)
    || searchText(records, ["occupationCode"]);
  const employerName = asText(employer?.name)
    || searchText(records, ["employerName", "employer", "employerCompanyName"]);
  const employmentReportedDate = asText(employer?.dateReported)
    || searchText(records, ["employmentReportedDate", "employerReportedDate"]);
  const incomeAmount = stripCibilSentinel(asText(employer?.income));
  const incomeFrequency = textAt(employer, "IncomeFreqIndicator", "description")
    || textAt(employer, "IncomeFreqIndicator", "symbol");
  const netGrossIndicator = textAt(employer, "NetGrossIndicator", "description")
    || textAt(employer, "NetGrossIndicator", "symbol");

  const scoreValue = asText(creditScore?.riskScore)
    || searchText(records, ["riskScore", "score", "creditScore", "scoreValue"]);
  const scoreName = asText(creditScore?.scoreName)
    || textAt(creditScore, "CreditScoreModel", "scoreName")
    || textAt(creditScore, "CreditScoreModel", "symbol")
    || searchText(records, ["scoreName", "scoreModel", "modelName"]);
  const populationRank = asText(creditScore?.populationRank);

  const reportId = asText(report?.ReferenceKey)
    || asText(asset?.AssetId)
    || searchText(records, ["ReferenceKey", "AssetId", "reportId"]);
  const reportStatus = asText(response?.ResponseStatus)
    || searchText(records, ["ResponseStatus"]);
  const reportExpiresOn = asText(asset?.ExpirationDate);
  const transactionId = textAt(asRecord(reportData), "transaction_id");

  return {
    reportId,
    reportStatus,
    reportExpiresOn,
    transactionId,
    fullName,
    dateOfBirth: textAt(borrower, "Birth", "date")
      || searchText(records, ["dateOfBirth", "dob", "birthDate", "birthDateString"]),
    gender: asText(borrower?.Gender) || searchText(records, ["gender"]),
    pan: cibilPan || searchText(records, ["pan", "panNumber", "PAN", "taxId", "taxIdentifier"]),
    ckycId,
    voterId,
    socialId,
    emails,
    phones,
    addresses,
    occupation,
    occupationCode,
    employerName,
    employmentReportedDate,
    incomeAmount,
    incomeFrequency,
    netGrossIndicator,
    scoreValue,
    scoreName,
    populationRank,
    factors: readFactors(creditScore, records),
    tradeLines: readTradeLines(report, records),
    inquiries: readInquiries(report, records),
    htmlUrl: searchText(records, ["htmlUrl", "reportHtmlUrl", "htmlReportUrl"]),
    pdfLink: searchText(records, ["credit_report_link", "pdfUrl", "reportPdfUrl", "creditReportLink"]),
    generatedAt: textAt(asRecord(reportData), "timestamp")
      || searchText(records, ["timestamp", "checkedAt", "generatedAt"]),
  };
};
