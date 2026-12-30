import Button from "../../components/ui/Button";
import FranchiseIcon from "../../components/ui/FranchiseIcon";
import type { FranchiseProfileResponse } from "../../api/franchiseProfile";
import type { FranchiseSession } from "../../utils/franchiseSession";
import { SECTIONS, type Section } from "./franchiseSections";
import type { agreementTone } from "./agreementTone";

interface FranchiseSidebarProps {
  session: FranchiseSession;
  profile: FranchiseProfileResponse["franchise"] | null;
  name: string;
  initials: string;
  partnerMeta: string;
  status: ReturnType<typeof agreementTone>;
  section: Section;
  customersCount: number;
  loansCount: number;
  refreshing: boolean;
  onGoToSection: (next: Section) => void;
  onRefresh: () => void;
  onSignOut: () => void;
}

/** Sticky identity, section navigation and actions of the franchisor dashboard. */
const FranchiseSidebar = ({
  session,
  profile,
  name,
  initials,
  partnerMeta,
  status,
  section,
  customersCount,
  loansCount,
  refreshing,
  onGoToSection,
  onRefresh,
  onSignOut,
}: FranchiseSidebarProps) => (
  <aside
    className="text-white lg:sticky lg:top-(--header-h) lg:flex lg:h-[calc(100vh-var(--header-h))] lg:w-66 lg:shrink-0 lg:flex-col lg:overflow-y-auto"
    style={{ background: "linear-gradient(165deg,var(--brand-navy-deep) 0%,var(--brand-navy) 58%,var(--brand-navy-light) 100%)" }}
  >
    <div className="flex items-center gap-3 px-4 pt-4 pb-3 lg:flex-col lg:items-start lg:gap-3 lg:px-5 lg:pt-5">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold lg:h-12 lg:w-12 lg:text-base"
        style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-yellow))", color: "var(--brand-navy-deep)" }}
        aria-hidden="true"
      >
        {initials}
      </span>

      <div className="min-w-0 flex-1 lg:w-full lg:flex-none">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em]" style={{ color: "var(--brand-yellow)" }}>
          Franchisee
        </p>
        <p className="truncate text-[15px] font-bold leading-tight text-white">{name}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] font-semibold text-white/60">
          <span>ID {session.franchiseId}</span>
          {profile?.isVerified && (
            <span className="rounded-full px-1.5 py-0.5 text-[10px] font-bold" style={{ background: "rgba(38,174,144,0.28)", color: "#d6fff5" }}>
              ✓ Verified
            </span>
          )}
        </p>
        {partnerMeta && (
          <p className="mt-1 hidden text-[11px] text-white/45 lg:block">{partnerMeta}</p>
        )}
      </div>

      <span
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold whitespace-nowrap"
        style={{ background: status.bg, border: `1px solid ${status.border}`, color: status.text }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.text }} aria-hidden="true" />
        {status.label}
      </span>
    </div>

    <p className="hidden px-5 pb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/35 lg:block">
      Workspace
    </p>

    <nav
      aria-label="Dashboard sections"
      className="grid grid-cols-2 gap-1 px-2.5 pb-2.5 lg:flex lg:flex-col lg:gap-0.5 lg:px-2.5 lg:pb-2"
    >
      {SECTIONS.map((item) => {
        const isActive = item.id === section;
        const count =
          item.id === "customers" ? customersCount : item.id === "loans" ? loansCount : null;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onGoToSection(item.id)}
            aria-current={isActive ? "page" : undefined}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[12.5px] font-bold whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 lg:w-full"
            style={
              isActive
                ? { background: "rgba(255,255,255,0.16)", color: "#fff" }
                : { color: "rgba(255,255,255,0.7)" }
            }
          >
            <FranchiseIcon name={item.icon} className="h-4 w-4 shrink-0" />
            <span className="truncate">{item.label}</span>
            {count !== null && (
              <span
                className="ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-extrabold"
                style={
                  isActive
                    ? { background: "rgba(255,255,255,0.22)", color: "#fff" }
                    : { background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.75)" }
                }
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </nav>

    <div className="flex items-center gap-2 border-t border-white/10 px-3 py-2.5 lg:mt-auto lg:flex-col lg:items-stretch">
      <Button
        variant="outline"
        size="sm"
        onClick={onRefresh}
        loading={refreshing}
        className="flex-1 border-white/25 bg-white/10 text-white hover:bg-white/20 lg:w-full lg:flex-none"
      >
        Refresh
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={onSignOut}
        className="flex-1 border-white/25 bg-white/10 text-white hover:bg-white/20 lg:w-full lg:flex-none"
      >
        Sign out
      </Button>
    </div>
  </aside>
);

export default FranchiseSidebar;
