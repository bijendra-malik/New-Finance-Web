import { useState } from "react";
import { ReportSection } from "./ReportSection";
import ReportAccountRow from "./ReportAccountRow";
import type { ReportTradeLine } from "./creditReportDetails";

interface ReportAccountsSectionProps {
  accounts: readonly ReportTradeLine[];
}

interface AccountGroup {
  label: string;
  dotColor: string;
  textColor: string;
  rows: { account: ReportTradeLine; index: number }[];
}

const accountKey = (account: ReportTradeLine, index: number): string =>
  `${account.accountNumber || account.creditorName}-${index}`;

const ReportAccountsSection = ({ accounts }: ReportAccountsSectionProps) => {
  const [openKeys, setOpenKeys] = useState<ReadonlySet<string>>(() => new Set());

  const toggleRow = (key: string) => {
    setOpenKeys((previous) => {
      const next = new Set(previous);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const indexed = accounts.map((account, index) => ({ account, index }));
  const openRows = indexed.filter(
    ({ account }) => account.status.trim().toLowerCase() !== "closed",
  );
  const closedRows = indexed.filter(
    ({ account }) => account.status.trim().toLowerCase() === "closed",
  );
  const groups: AccountGroup[] = [
    { label: "Open Accounts", dotColor: "#16a34a", textColor: "#15803d", rows: openRows },
    { label: "Closed Accounts", dotColor: "#dc2626", textColor: "#b91c1c", rows: closedRows },
  ].filter((group) => group.rows.length > 0);

  return (
    <ReportSection title={`Credit Accounts (${accounts.length})`}>
      {accounts.length === 0 ? (
        <p className="text-[13px] text-slate-500">No credit accounts are listed in this report.</p>
      ) : (
        <div className="space-y-4">
          {groups.map((group) => (
            <div
              key={group.label}
              className="min-w-0 overflow-hidden rounded-2xl border border-slate-200"
            >
              <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: group.dotColor }}
                  aria-hidden="true"
                />
                <h4
                  className="text-[11.5px] font-extrabold uppercase tracking-[0.14em]"
                  style={{ color: group.textColor }}
                >
                  {group.label}
                </h4>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10.5px] font-extrabold text-slate-600">
                  {group.rows.length}
                </span>
              </div>

              <div className="hidden border-b border-slate-100 bg-white px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-slate-600 md:grid md:grid-cols-[1.3fr_1fr_1.3fr_0.9fr_1rem] md:gap-3">
                <span>Member Name</span>
                <span>Account Type</span>
                <span>Account Number</span>
                <span>Ownership</span>
                <span aria-hidden="true" />
              </div>

              <ul className="divide-y divide-slate-100 bg-white">
                {group.rows.map(({ account, index }) => {
                  const key = accountKey(account, index);
                  return (
                    <ReportAccountRow
                      key={key}
                      account={account}
                      expanded={openKeys.has(key)}
                      onToggle={() => toggleRow(key)}
                      panelId={`credit-account-details-${index}`}
                    />
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </ReportSection>
  );
};

export default ReportAccountsSection;
