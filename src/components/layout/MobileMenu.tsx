import type { RefObject } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";
import {
  APPLICATION_STATUS_LINK,
  FRANCHISEE_LOGIN_LINK,
  NAV_LINKS,
  isRouteActive,
  menuItems,
} from "./headerNavigation";

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  openDropdown: string | null;
  drawerRef: RefObject<HTMLDivElement | null>;
  onToggleDropdown: (dropdown: string) => void;
  onClose: () => void;
}

const rowBase =
  "flex min-h-11 items-center rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-[0.06em] transition-all duration-150";
const rowActive = "bg-(--brand-teal-14) text-(--brand-navy)";
const rowIdle = "text-slate-700 hover:bg-slate-50 hover:text-(--brand-navy)";

const linkStyle = (href: string, active: boolean) => {
  if (href === FRANCHISEE_LOGIN_LINK.href) {
    return "justify-center bg-(--brand-navy) text-white shadow-[0_3px_10px_rgba(6,106,156,0.16)] hover:bg-(--brand-navy-deep) active:scale-[0.98]";
  }
  if (href === APPLICATION_STATUS_LINK.href) {
    return "mt-1.5 justify-center border border-(--brand-teal-44) bg-(--brand-teal-14) text-(--brand-navy) hover:border-(--brand-teal) hover:bg-(--brand-teal) hover:text-white active:scale-[0.98]";
  }
  return active ? rowActive : rowIdle;
};

const MobileMenu = ({
  open,
  pathname,
  openDropdown,
  drawerRef,
  onToggleDropdown,
  onClose,
}: MobileMenuProps) => {
  if (!open) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 top-(--header-h) bg-slate-950/35 backdrop-blur-[2px] xl:hidden"
        style={{ zIndex: "calc(var(--z-header) - 1)" }}
        onClick={onClose}
      />

      <div
        id="mobile-nav"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="mobile-panel fixed right-3 top-[calc(var(--header-h)+0.5rem)] max-h-[calc(100dvh-var(--header-h)-1.5rem)] w-[min(20rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-2xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5 xl:hidden"
        style={{ zIndex: "var(--z-header)" }}
      >
        <nav aria-label="Mobile" className="font-medium text-slate-600">
          <ul className="flex flex-col p-2">
            {[...NAV_LINKS, FRANCHISEE_LOGIN_LINK, APPLICATION_STATUS_LINK].map((link) => {
              const active = isRouteActive(pathname, link.href, link.match);

              if (link.dropdown) {
                const dropdownOpen = openDropdown === link.dropdown;
                return (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => onToggleDropdown(link.dropdown!)}
                      aria-expanded={dropdownOpen}
                      aria-current={active ? "page" : undefined}
                      className={`mt-0.5 w-full justify-between text-left ${rowBase} ${
                        active ? rowActive : rowIdle
                      }`}
                    >
                      <span className="pointer-events-none">{link.label}</span>
                      <ChevronDown
                        size={16}
                        strokeWidth={2.4}
                        aria-hidden="true"
                        className={`text-slate-400 transition-transform duration-300 ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="mb-1 ml-4 mt-1 rounded-xl border border-slate-100 bg-slate-50 p-1">
                        {menuItems(link.dropdown).map((item) => (
                          <Link
                            key={item.key}
                            to={item.to}
                            aria-current={pathname === item.to ? "page" : undefined}
                            className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-[13px] transition-colors hover:bg-white hover:text-(--brand-navy) ${
                              pathname === item.to
                                ? "bg-white font-bold text-(--brand-navy)"
                                : "font-medium text-slate-600"
                            }`}
                            onClick={onClose}
                          >
                            <ChevronRight
                              size={14}
                              strokeWidth={2.4}
                              aria-hidden="true"
                              className="text-(--brand-teal)"
                            />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              }

              const isCta = link.href === FRANCHISEE_LOGIN_LINK.href;
              return (
                <li
                  key={link.label}
                  className={isCta ? "mt-2 pt-1" : undefined}
                >
                  <Link
                    to={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`${rowBase} ${linkStyle(link.href, active)}`}
                    onClick={onClose}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default MobileMenu;
