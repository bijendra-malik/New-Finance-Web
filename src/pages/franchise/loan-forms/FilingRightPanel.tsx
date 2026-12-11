import FranchiseIcon from "../../../components/franchise/FranchiseIcon";
import { fullNameInitials } from "../../../components/franchise/dashboard/franchiseFormat";
import type { FranchiseCustomer, FranchiseCustomerDraft } from "../../../api/franchiseCustomers";
import type { LoanProduct } from "./loanCatalogue";
import { LockBadge } from "./FilingStepsAside";

/** RIGHT PANEL — the client and the filing summary. */
export const FilingRightPanel = ({
  customer,
  product,
  franchiseId,
  draft,
  draftIsPending,
  proceeded,
  finalized,
  onChangeCustomer,
}: {
  customer: FranchiseCustomer | null;
  product: LoanProduct;
  franchiseId: string;
  draft: FranchiseCustomerDraft | null;
  draftIsPending: boolean;
  proceeded: boolean;
  finalized: boolean;
  onChangeCustomer: () => void;
}) => {
  const clientPanel = (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Customer</p>
      {customer ? (
        <>
          <div className="mt-3 flex items-center gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[13px] font-extrabold text-white"
              style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-navy))" }}
              aria-hidden="true"
            >
              {fullNameInitials(customer.fullName)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[14px] font-extrabold text-slate-800">{customer.fullName}</p>
              <p className="truncate text-[11.5px] text-slate-500">{customer.mobile}</p>
            </div>
          </div>
          <dl className="mt-3.5 space-y-2">
            {[
              ["PAN", customer.panNumber],
              ["Date of birth", customer.dob ? String(customer.dob).slice(0, 10) : ""],
              ["City", [customer.city, customer.state].filter(Boolean).join(", ")],
              ["Pincode", customer.pincode],
            ]
              .filter(([, value]) => Boolean(value))
              .map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-3">
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</dt>
                  <dd className="min-w-0 truncate text-[12px] font-semibold text-slate-700">{value}</dd>
                </div>
              ))}
          </dl>
          <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-4 text-slate-500">
            <FranchiseIcon name="lock" className="mt-0.5 h-3 w-3 shrink-0" />
            Taken from the customer record.
          </p>
          {!proceeded && (
            <button
              type="button"
              onClick={onChangeCustomer}
              className="mt-2 text-[11.5px] font-bold text-(--brand-teal) hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33)"
            >
              Change customer
            </button>
          )}
        </>
      ) : (
        <p className="mt-2 text-[12px] leading-5 text-slate-500">
          No customer selected yet. Choose one from the registry to file this {product.name}.
        </p>
      )}
    </div>
  );

  const filingPanel = (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">This filing</p>
      <div className="mt-3 flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg" style={{ background: "var(--brand-navy-14)" }} aria-hidden="true">
          {product.icon}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-extrabold text-slate-800">{product.name}</p>
          <p className="text-[11px] text-slate-500">{product.category}</p>
        </div>
      </div>
      <dl className="mt-3.5 space-y-2">
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Franchise ID</dt>
          <dd className="text-[12px] font-semibold text-slate-700">{franchiseId}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Amount</dt>
          <dd className="text-right text-[12px] font-semibold text-slate-700">{product.amount}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tenure</dt>
          <dd className="text-right text-[12px] font-semibold text-slate-700">{product.tenure}</dd>
        </div>
      </dl>
      <div className="mt-3.5 rounded-xl px-3 py-2.5" style={{ background: "var(--brand-navy-14)" }}>
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-(--brand-navy)">Application state</p>
        <p className="mt-0.5 text-[12px] font-semibold text-slate-700">
          {finalized
            ? "Submitted — the lenders have it"              : draftIsPending
                ? "Draft saved — awaiting its credit score"
                : proceeded
                  ? "Details final — enter the credit score"
                  : draft
                    ? "Unfinished draft saved"
                    : "Not started yet"}
        </p>
      </div>
    </div>
  );

  return (
    <aside className="hidden w-72 shrink-0 flex-col gap-4 overflow-y-auto border-l bg-slate-50 p-4 lg:flex" style={{ borderColor: "#e2e8f0" }}>
      {clientPanel}
      {filingPanel}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Progress</p>
        <p className="mt-2 text-[12px] leading-5 text-slate-600">
          {!customer
            ? "Choose the customer this application is filed for."
            : !proceeded
              ? "Fill the form, then proceed — the details become final at that point."
              : finalized
                ? "The application is with the lenders; its status updates in All Loans."
                : "Details have been saved. Enter the customer's credit score to submit the application."}
        </p>
        {customer && (
          <p className="mt-3">
            <LockBadge hint="Filed Under Your Franchise ID" />
          </p>
        )}
      </div>
    </aside>
  );
};
