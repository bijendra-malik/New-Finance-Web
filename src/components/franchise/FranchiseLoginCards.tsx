import { Link } from "react-router-dom";
import FranchiseIcon from "../ui/FranchiseIcon";
import { FRANCHISE_EMAIL } from "./franchiseData";

const PORTAL_POINTS = [
  "Check your Franchisee agreement status at a glance",
  "Keep plan, renewal and agreement details in one place",
  "Track leads submitted under your Franchisee agreement",
  "Review payout statements for successfully disbursed cases",
];

const ArrowIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

export const PortalBenefitsCard = () => (
  <div className="rounded-2xl border border-(--border-subtle) bg-white p-5 shadow-[0_2px_10px_rgba(6,106,156,0.06)]">
    <p className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-(--brand-teal-deep)">
      <span aria-hidden="true" className="h-1 w-5 rounded-full bg-(--brand-teal)" />
      Portal benefits
    </p>
    <h2 className="mt-2.5 text-base font-extrabold leading-snug tracking-tight text-slate-900">
      One desk for your franchise business
    </h2>
    <ul className="mt-4 space-y-3">
      {PORTAL_POINTS.map((point) => (
        <li key={point} className="flex items-start gap-2.5">
          <span
            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
            style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-navy))" }}
          >
            <FranchiseIcon name="check" filled className="h-3 w-3" />
          </span>
          <p className="text-[13px] leading-6 text-slate-600">{point}</p>
        </li>
      ))}
    </ul>
  </div>
);

export const FranchiseQuickLinks = () => (
  <>
    <Link
      to="/franchise"
      className="group flex items-center justify-between gap-4 rounded-xl border border-(--border-subtle) bg-white px-4 py-3.5 transition hover:border-(--brand-teal)/40 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40"
    >
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Looking to apply for a Franchisee instead?
        </span>
        <span className="mt-0.5 block text-[13px] font-bold text-(--brand-navy) group-hover:underline">
          Go to the Be A Franchisee Application
        </span>
      </span>
      <span className="text-(--brand-navy)">
        <ArrowIcon />
      </span>
    </Link>
    <Link
      to="/franchise-application-status"
      className="group flex items-center justify-between gap-4 rounded-xl border border-(--border-subtle) bg-white px-4 py-3.5 transition hover:border-(--brand-teal)/40 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40"
    >
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Waiting for approval?
        </span>
        <span className="mt-0.5 block text-[13px] font-bold text-(--brand-navy) group-hover:underline">
          Check your Franchisee application status
        </span>
      </span>
      <span className="text-(--brand-navy)">
        <ArrowIcon />
      </span>
    </Link>
  </>
);

export const FranchiseHelpCard = () => (
  <div className="rounded-2xl border border-(--border-subtle) bg-white p-5 shadow-[0_2px_10px_rgba(6,106,156,0.06)]">
    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-(--brand-navy-14) text-(--brand-navy)">
      <FranchiseIcon name="mail" className="h-4.5 w-4.5" />
    </span>
    <h2 className="mt-3 text-base font-extrabold leading-snug tracking-tight text-slate-900">
      Need help signing in?
    </h2>
    <p className="mt-1.5 text-[13px] leading-6 text-slate-600">
      Write to the franchise team if your credentials need to be re-issued.
    </p>
    <a
      href={`mailto:${FRANCHISE_EMAIL}`}
      className="group mt-3 inline-flex items-center gap-1.5 rounded text-[13px] font-bold text-(--brand-navy) underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40"
    >
      {FRANCHISE_EMAIL}
      <ArrowIcon />
    </a>
  </div>
);
