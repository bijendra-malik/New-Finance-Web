import { Link } from "react-router-dom";
import FranchiseIcon from "../../../components/ui/FranchiseIcon";
import { fullNameInitials } from "../../../features/franchise-dashboard/franchiseFormat";
import type { StepKey, StepMeta } from "./filingDashboardParts";

export const LockBadge = ({ hint }: { hint: string }) => (
  <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400" role="note">
    <FranchiseIcon name="lock" className="h-3 w-3" />
    {hint}
  </span>
);

const FranchiseHeader = ({
  franchiseName,
  franchiseId,
  status,
}: {
  franchiseName: string;
  franchiseId: string;
  status: { label: string; bg: string; border: string; text: string };
}) => (
  <div className="border-b px-5 py-5" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
    <div className="flex items-center gap-3">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold"
        style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-yellow))", color: "var(--brand-navy-deep)" }}
        aria-hidden="true"
      >
        {fullNameInitials(franchiseName)}
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em]" style={{ color: "var(--brand-yellow)" }}>
          Franchisee
        </p>
        <p className="truncate text-[13.5px] font-bold leading-tight text-white">{franchiseName}</p>
        <p className="mt-0.5 truncate text-[11px] text-white/50">ID {franchiseId}</p>
      </div>
    </div>
    <span
      className="mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold"
      style={{ background: status.bg, border: `1px solid ${status.border}`, color: status.text }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.text }} aria-hidden="true" />
      {status.label}
    </span>
  </div>
);

/** LEFT SIDEBAR — franchise identity and the filing steps. */
export const FilingStepsAside = ({
  steps,
  step,
  locked,
  onSelect,
  franchiseName,
  franchiseId,
  status,
}: {
  steps: StepMeta[];
  step: StepKey;
  locked: (key: StepKey) => string;
  onSelect: (key: StepKey) => void;
  franchiseName: string;
  franchiseId: string;
  status: { label: string; bg: string; border: string; text: string };
}) => (
  <aside
    className="hidden md:flex w-64 shrink-0 flex-col overflow-y-auto border-r"
    style={{ background: "linear-gradient(180deg, var(--brand-navy-deep) 0%, var(--brand-navy) 100%)", borderColor: "rgba(255,255,255,0.08)" }}
  >
    <FranchiseHeader franchiseName={franchiseName} franchiseId={franchiseId} status={status} />

    <nav aria-label="Filing steps" className="flex-1 px-3 py-4">
      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
        Filing steps
      </p>
      <ol className="space-y-1">
        {steps.map((meta, index) => {
          const hint = locked(meta.key);
          const isLocked = Boolean(hint);
          const active = step === meta.key;
          return (
            <li key={meta.key}>
              {index > 0 && (
                <div className="flex items-center gap-2 px-3 py-1.5" aria-hidden="true">
                  <span className="h-px flex-1" style={{ background: "rgba(255,255,255,0.12)" }} />
                  <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
                    {isLocked ? "Locked" : "Next step"}
                  </span>
                </div>
              )}
              <button
                type="button"
                onClick={() => { if (!isLocked) onSelect(meta.key); }}
                disabled={isLocked}
                aria-current={active ? "step" : undefined}
                aria-disabled={isLocked}
                title={isLocked ? hint : undefined}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all disabled:cursor-not-allowed"
                style={active
                  ? { background: "rgba(255,255,255,0.15)", borderLeft: "3px solid var(--brand-teal)" }
                  : { background: "transparent", borderLeft: "3px solid transparent", opacity: isLocked ? 0.5 : 1 }}
              >
                <span className="shrink-0 text-white/80">{meta.icon}</span>
                <span className="min-w-0">
                  <span className={`block text-[13px] font-semibold leading-tight ${active ? "text-white" : "text-white/70"}`}>
                    {meta.label}
                  </span>
                  <span className="block text-[10px] leading-tight" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {isLocked ? hint : meta.desc}
                  </span>
                </span>
                <span className="ml-auto shrink-0 text-white/60" aria-hidden="true">
                  {isLocked ? <FranchiseIcon name="lock" className="h-3 w-3" /> : "✓"}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>

    <div className="px-4 pb-5">
      <Link
        to="/franchisor-dashboard?section=apply"
        className="block rounded-xl px-3 py-2.5 text-center text-[11.5px] font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        style={{ background: "rgba(255,255,255,0.07)" }}
      >
        ← Back to dashboard
      </Link>
    </div>
  </aside>
);

/** The same steps as a compact bar on small screens. */
export const FilingStepsBar = ({
  steps,
  step,
  locked,
  onSelect,
}: {
  steps: StepMeta[];
  step: StepKey;
  locked: (key: StepKey) => string;
  onSelect: (key: StepKey) => void;
}) => (
  <div
    className="md:hidden sticky top-0 z-(--z-sticky) flex border-b"
    style={{ background: "linear-gradient(90deg,var(--brand-navy-deep),var(--brand-navy))", borderColor: "rgba(255,255,255,0.1)" }}
  >
    {steps.map((meta) => {
      const isLocked = Boolean(locked(meta.key));
      const active = step === meta.key;
      return (
        <button
          key={meta.key}
          type="button"
          onClick={() => { if (!isLocked) onSelect(meta.key); }}
          disabled={isLocked}
          aria-current={active ? "step" : undefined}
          className="flex flex-1 flex-col items-center gap-0.5 py-2.5 transition-all disabled:cursor-not-allowed"
          style={active
            ? { borderBottom: "2px solid var(--brand-teal)", color: "#fff" }
            : { borderBottom: "2px solid transparent", color: "rgba(255,255,255,0.5)", opacity: isLocked ? 0.55 : 1 }}
        >
          <span>{isLocked ? "🔒" : meta.icon}</span>
          <span className="text-[9px] font-semibold whitespace-nowrap">{meta.short}</span>
        </button>
      );
    })}
  </div>
);
