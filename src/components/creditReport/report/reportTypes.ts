export interface ReportAddress {
  line: string;
  addressType: string;
  addressTypeCode: string;
  residenceCode: string;
  residenceCodeCode: string;
  reportedBy: string;
  pincode: string;
  region: string;
  reportedDate: string;
}

export interface ReportFactor {
  title: string;
  detail: string;
}

export interface ReportPaymentMonth {
  date: string;
  status: string;
}

export interface ReportTradeLine {
  creditorName: string;
  accountNumber: string;
  accountTypeCode: string;
  accountTypeLabel: string;
  ownership: string;
  ownershipCode: string;
  status: string;
  subscriberCode: string;
  statusDate: string;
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
  paymentFrequency: string;
  paymentFrequencyCode: string;
  cashLimit: string;
  settlementAmount: string;
  writtenOffTotal: string;
  writtenOffPrincipal: string;
  paymentHistory: ReportPaymentMonth[];
  creditGuarantorGroup?: string;
  creditGuarantorType?: string;
  matchedType?: string;
  linkedAccounts?: string;
  securityStatus?: string;
  securityType?: string;
  securityValue?: string;
  accountRemarks?: string;
  accountInDispute?: string;
  suitFiledStatus?: string;
  writtenOffSettledStatus?: string;
  writeOffDate?: string;
  suitFiledDate?: string;
  obligation?: string;
  originalTerm?: string;
  termToMaturity?: string;
  repaymentTenure?: string;
  occupation?: string;
  incomeFrequency?: string;
  incomeAmount?: string;
}

export interface ReportInquiry {
  date: string;
  subscriberName: string;
  amount: string;
  inquiryType: string;
  purpose: string;
  purposeCode: string;
  controlNumber: string;
}

export interface ReportScorePoint {
  date: string;
  value: string;
}

export interface ReportSummaryField {
  label: string;
  value: string;
  kind?: "text" | "amount";
}

export interface ReportSummaryGroup {
  title: string;
  fields: ReportSummaryField[];
}

export interface CreditReportDetails {
  reportId?: string;
  batchId?: string;
  reportStatus?: string;
  requestedOn?: string;
  issuedOn?: string;
  scoreHistory?: ReportScorePoint[];
  accountSummary?: ReportSummaryGroup[];
  fullName: string;
  dateOfBirth: string;
  gender: string;
  pan: string;
  ckycId: string;
  voterId?: string;
  socialId?: string;
  emails: string[];
  phones: string[];
  addresses: ReportAddress[];
  occupation: string;
  occupationCode: string;
  employerName: string;
  employmentReportedDate: string;
  incomeAmount?: string;
  incomeFrequency?: string;
  netGrossIndicator?: string;
  scoreValue: string;
  scoreName: string;
  populationRank?: string;
  reportExpiresOn?: string;
  transactionId?: string;
  factors: ReportFactor[];
  tradeLines: ReportTradeLine[];
  inquiries: ReportInquiry[];
  htmlUrl: string;
  pdfLink: string;
  generatedAt: string;
}
