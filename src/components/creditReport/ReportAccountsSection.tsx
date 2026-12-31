import { CreditCard } from "lucide-react";
import { InfoRow, ReportSection } from "./ReportSection";
import { dash, formatReportAmount, formatReportDate, show } from "./reportDetailsUi";
import type { ReportTradeLine } from "./creditReportDetails";

interface ReportAccountsSectionProps {
  accounts: readonly ReportTradeLine[];
}

/** Credit accounts (tradelines) with balances and payment history. */
const ReportAccountsSection = ({ accounts }: ReportAccountsSectionProps) => (
  <ReportSection title={`Credit Accounts (${accounts.length})`}>
    {accounts.length === 0 ? (
      <p className="text-[13px] text-slate-500">No credit accounts are listed in this report.</p>
    ) : (
      <div className="space-y-3">
        {accounts.map((account, index) => (
          <article
            key={`${account.creditorName}-${account.accountNumber}-${index}`}
            className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-[13.5px] font-extrabold text-slate-900">
                  <CreditCard className="h-4 w-4 shrink-0 text-(--brand-navy)" aria-hidden="true" />
                  {show(account.creditorName)}
                </p>
                <p className="mt-0.5 font-mono text-[11.5px] text-slate-500">
                  {show(account.accountNumber)}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(account.accountTypeLabel || account.accountTypeCode) && (
                  <span className="rounded-full bg-(--brand-teal-14) px-2.5 py-0.5 text-[10.5px] font-extrabold text-(--brand-navy)">
                    {account.accountTypeLabel || `Type code ${account.accountTypeCode}`}
                  </span>
                )}
                {account.status && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold ${account.status === "Open"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                      }`}
                  >
                    {account.status}
                  </span>
                )}
              </div>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              <InfoRow label="Current balance" value={formatReportAmount(account.currentBalance)} />
              <InfoRow label="High balance" value={formatReportAmount(account.highBalance)} />
              <InfoRow label="EMI" value={formatReportAmount(account.emiAmount)} />
              <InfoRow label="Amount past due" value={formatReportAmount(account.amountPastDue)} />
              <InfoRow label="Credit limit" value={formatReportAmount(account.creditLimit)} />
              <InfoRow label="Actual payment" value={formatReportAmount(account.actualPaymentAmount)} />
              <InfoRow
                label="Interest rate"
                value={Number(account.interestRate) >= 0 ? `${account.interestRate}%` : dash}
              />
              <InfoRow
                label="Tenure"
                value={Number(account.tenureMonths) > 0 ? `${account.tenureMonths} months` : dash}
              />
              <InfoRow label="Opened on" value={formatReportDate(account.dateOpened)} />
              <InfoRow label="Last payment" value={formatReportDate(account.dateLastPayment)} />
              <InfoRow label="Reported on" value={formatReportDate(account.dateReported)} />
              <InfoRow label="Closed on" value={formatReportDate(account.dateClosed)} />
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
                      className="min-w-16 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-center"
                    >
                      <p className="text-[10px] font-bold text-slate-500">
                        {month.date
                          ? new Date(month.date).toLocaleDateString("en-IN", {
                            month: "short",
                            year: "2-digit",
                          })
                          : dash}
                      </p>
                      <p className="mt-0.5 text-[11px] font-extrabold text-slate-700">
                        {show(month.status)}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </article>
        ))}
      </div>
    )}
  </ReportSection>
);

export default ReportAccountsSection;
