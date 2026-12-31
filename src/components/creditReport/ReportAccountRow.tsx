import { ChevronDown } from "lucide-react";
import { InfoRow } from "./ReportSection";
import { dash, formatReportAmount, formatReportDate, formatReportMonth, show } from "./reportDetailsUi";
import type { ReportTradeLine } from "./report/reportTypes";

interface ReportAccountRowProps {
  account: ReportTradeLine;
  expanded: boolean;
  onToggle: () => void;
  panelId: string;
}

const isValidAmount = (value: string): boolean => value !== "" && Number.isFinite(Number(value)) && Number(value) >= 0;

/** One credit account: summary columns on the surface, full details when expanded. */
const ReportAccountRow = ({ account, expanded, onToggle, panelId }: ReportAccountRowProps) => (
  <li>
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      aria-controls={panelId}
      className="flex w-full items-start gap-2.5 px-3 py-3.5 text-left transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-teal)/40 sm:gap-3 sm:px-4 md:items-center"
    >
      <span className="grid min-w-0 flex-1 grid-cols-1 gap-x-3 gap-y-2 md:grid-cols-[1.3fr_1fr_1.3fr_0.9fr] md:items-center md:gap-3">
        <span className="min-w-0">
          <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 md:hidden">
            Member Name
          </span>
          <span className="block wrap-break-word text-[12.5px] font-extrabold text-slate-900 sm:text-[13px]">
            {show(account.creditorName)}
          </span>
        </span>
        <span className="min-w-0">
          <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 md:hidden">
            Account Type
          </span>
          <span className="block wrap-break-word text-[13px] font-semibold text-slate-700">
            {account.accountTypeLabel || (account.accountTypeCode ? `Type code ${account.accountTypeCode}` : dash)}
            {account.accountTypeLabel && account.accountTypeCode && (
              <span className="ml-1 font-mono text-[11px] font-semibold text-slate-500">
                ({account.accountTypeCode})
              </span>
            )}
          </span>
        </span>
        <span className="min-w-0">
          <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 md:hidden">
            Account Number
          </span>
          <span className="block wrap-break-word font-mono text-[12px] font-semibold text-slate-700">
            {show(account.accountNumber)}
          </span>
        </span>
        <span className="min-w-0">
          <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 md:hidden">
            Ownership
          </span>
          <span className="block wrap-break-word text-[13px] font-semibold text-slate-700">
            {show(account.ownership)}
            {account.ownershipCode && (
              <span className="ml-1 font-mono text-[11px] font-semibold text-slate-500">
                ({account.ownershipCode})
              </span>
            )}
          </span>
        </span>
      </span>
      <ChevronDown
        className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 sm:mt-0 ${expanded ? "rotate-180" : ""
          }`}
        aria-hidden="true"
      />
    </button>

    {expanded && (
      <div id={panelId} className="border-t border-slate-100 bg-slate-50/60 px-3 pb-4 pt-3.5 sm:px-4">
        <dl className="grid grid-cols-2 gap-1.5 sm:gap-2 md:grid-cols-3 lg:grid-cols-4">
          <InfoRow label="Date Reported" value={formatReportDate(account.dateReported)} />
          <InfoRow label="Date Opened" value={formatReportDate(account.dateOpened)} />
          <InfoRow label="Sanction Amount" value={formatReportAmount(account.highBalance)} />
          <InfoRow label="Current Balance" value={formatReportAmount(account.currentBalance)} />
          <InfoRow label="EMI Amount" value={formatReportAmount(account.emiAmount)} />
          <InfoRow label="Overdue" value={formatReportAmount(account.amountPastDue)} />
          <InfoRow label="Credit Limit" value={formatReportAmount(account.creditLimit)} />
          <InfoRow label="Actual Payment" value={formatReportAmount(account.actualPaymentAmount)} />
          <InfoRow label="Status Date" value={formatReportDate(account.statusDate)} />
          <InfoRow
            label="Payment Frequency"
            value={
              account.paymentFrequency ? (
                <>
                  {account.paymentFrequency}
                  {account.paymentFrequencyCode && (
                    <span className="ml-1 font-mono text-[11px] font-semibold text-slate-500">
                      ({account.paymentFrequencyCode})
                    </span>
                  )}
                </>
              ) : (
                show(account.paymentFrequencyCode)
              )
            }
          />
          <InfoRow label="Subscriber Code" value={show(account.subscriberCode)} />
          <InfoRow
            label="Interest Rate"
            value={
              account.interestRate !== "" &&
              Number.isFinite(Number(account.interestRate)) &&
              Number(account.interestRate) > 0
                ? `${account.interestRate}%`
                : dash
            }
          />
          <InfoRow
            label="Tenure"
            value={Number(account.tenureMonths) > 0 ? `${account.tenureMonths} months` : dash}
          />
          <InfoRow label="Last Payment" value={formatReportDate(account.dateLastPayment)} />
          <InfoRow label="Closed On" value={formatReportDate(account.dateClosed)} />
          {isValidAmount(account.cashLimit) && (
            <InfoRow label="Cash Limit" value={formatReportAmount(account.cashLimit)} />
          )}
          {isValidAmount(account.settlementAmount) && (
            <InfoRow label="Settlement Amount" value={formatReportAmount(account.settlementAmount)} />
          )}
          {isValidAmount(account.writtenOffTotal) && (
            <InfoRow label="Written Off (Total)" value={formatReportAmount(account.writtenOffTotal)} />
          )}
          {isValidAmount(account.writtenOffPrincipal) && (
            <InfoRow label="Written Off (Principal)" value={formatReportAmount(account.writtenOffPrincipal)} />
          )}
          {account.creditGuarantorGroup && (
            <InfoRow label="Guarantor Group" value={show(account.creditGuarantorGroup)} />
          )}
          {account.creditGuarantorType && (
            <InfoRow label="Guarantor Type" value={show(account.creditGuarantorType)} />
          )}
          {account.matchedType && (
            <InfoRow label="Matched Type" value={show(account.matchedType)} />
          )}
          {account.securityStatus && (
            <InfoRow label="Security Status" value={show(account.securityStatus)} />
          )}
          {account.securityType && (
            <InfoRow label="Security Type" value={show(account.securityType)} />
          )}
          {isValidAmount(account.securityValue ?? "") && (
            <InfoRow label="Security Value" value={formatReportAmount(account.securityValue ?? "")} />
          )}
          {account.obligation && isValidAmount(account.obligation) && (
            <InfoRow label="Obligation" value={formatReportAmount(account.obligation)} />
          )}
          {Number(account.originalTerm) > 0 && (
            <InfoRow label="Original Term" value={`${account.originalTerm} months`} />
          )}
          {Number(account.termToMaturity) > 0 && (
            <InfoRow label="Term to Maturity" value={`${account.termToMaturity} months`} />
          )}
          {Number(account.repaymentTenure) > 0 && (
            <InfoRow label="Repayment Tenure" value={`${account.repaymentTenure} months`} />
          )}
          {account.occupation && (
            <InfoRow label="Occupation" value={show(account.occupation)} />
          )}
          {account.incomeFrequency && (
            <InfoRow label="Income Frequency" value={show(account.incomeFrequency)} />
          )}
          {isValidAmount(account.incomeAmount ?? "") && (
            <InfoRow label="Income Amount" value={formatReportAmount(account.incomeAmount ?? "")} />
          )}
          {account.accountRemarks && (
            <InfoRow label="Account Remarks" value={show(account.accountRemarks)} />
          )}
          {account.accountInDispute && (
            <InfoRow label="In Dispute" value={show(account.accountInDispute)} />
          )}
          {account.suitFiledStatus && (
            <InfoRow label="Suit / Wilful Default" value={show(account.suitFiledStatus)} />
          )}
          {account.writtenOffSettledStatus && (
            <InfoRow label="Written Off / Settled" value={show(account.writtenOffSettledStatus)} />
          )}
          {account.writeOffDate && (
            <InfoRow label="Write-off Date" value={formatReportDate(account.writeOffDate)} />
          )}
          {account.suitFiledDate && (
            <InfoRow label="Suit Filed Date" value={formatReportDate(account.suitFiledDate)} />
          )}
          {account.linkedAccounts && (
            <InfoRow label="Linked Accounts" value={show(account.linkedAccounts)} />
          )}
        </dl>

        {account.paymentHistory.length > 0 && (
          <>
            <p className="mt-3.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">
              Payment history (month · bureau status value)
            </p>
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {account.paymentHistory.map((month, monthIndex) => (
                <li
                  key={`${month.date || "month"}-${monthIndex}`}
                  className="min-w-14 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-center sm:min-w-16"
                >
                  <p className="text-[10px] font-bold text-slate-500">
                    {formatReportMonth(month.date)}
                  </p>
                  <p className="mt-0.5 text-[11px] font-extrabold text-slate-700">
                    {show(month.status)}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    )}
  </li>
);

export default ReportAccountRow;
