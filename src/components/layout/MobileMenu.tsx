import type { RefObject } from "react";
import { Link } from "react-router-dom";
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
        className="fixed inset-0 top-(--header-h) bg-slate-950/40 backdrop-blur-[2px] xl:hidden"
        style={{ zIndex: "calc(var(--z-header) - 1)" }}
        onClick={onClose}
      />

      <div
        id="mobile-nav"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="mobile-drawer fixed right-0 top-(--header-h) bottom-0 w-[min(20rem,calc(100vw-2.5rem))] overflow-y-auto border-l border-slate-200/80 bg-white shadow-2xl xl:hidden"
        style={{ zIndex: "var(--z-header)" }}
      >
        <nav className="text-slate-600 font-medium">
          <ul className="flex flex-col divide-y divide-slate-200">
            {[...NAV_LINKS, FRANCHISEE_LOGIN_LINK, APPLICATION_STATUS_LINK].map((link) =>
              link.dropdown ? (
                <li key={link.label}>
                  <button
                    onClick={() => onToggleDropdown(link.dropdown!)}
                    aria-expanded={openDropdown === link.dropdown}
                    className="flex min-h-13 w-full items-center justify-between px-5 py-4 text-left text-xs font-bold uppercase tracking-[0.06em] text-slate-700 transition-colors hover:bg-(--brand-teal-14) hover:text-(--brand-navy) active:bg-(--brand-teal-26) active:text-(--brand-navy-deep)"
                  >
                    <span className="pointer-events-none">{link.label}</span>
                    <svg
                      className={`h-4 w-4 transition-transform duration-300 ${
                        openDropdown === link.dropdown ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  {openDropdown === link.dropdown && (
                    <div className="bg-slate-50 border-l-4 border-emerald-500 pl-0">
                      {menuItems(link.dropdown).map((item) => (
                        <Link
                          key={item.key}
                          to={item.to}
                          aria-current={pathname === item.to ? "page" : undefined}
                          className="block border-b border-slate-100 px-8 py-3 text-xs font-medium text-slate-600 transition-colors last:border-b-0 hover:bg-(--brand-teal-14) hover:text-(--brand-navy) active:bg-(--brand-teal-26) active:text-(--brand-navy-deep)"
                          onClick={onClose}
                        >
                          → {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ) : (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className={`flex min-h-13 items-center px-5 py-4 text-xs uppercase font-bold tracking-[0.06em] transition-all duration-150 ${
                      link.href === FRANCHISEE_LOGIN_LINK.href
                        ? "mx-4 my-3 justify-center rounded-xl bg-(--brand-navy) text-white hover:bg-(--brand-navy-deep) active:bg-(--brand-teal-deep) active:scale-[0.98]"
                        : link.href === APPLICATION_STATUS_LINK.href
                          ? "mx-4 mb-4 justify-center rounded-xl border border-(--brand-teal-44) bg-(--brand-teal-14) text-(--brand-navy) hover:border-(--brand-teal) hover:bg-(--brand-teal) hover:text-white active:border-(--brand-teal-deep) active:bg-(--brand-teal-deep) active:text-white active:scale-[0.98]"
                          : "text-slate-700 hover:bg-(--brand-teal-14) hover:text-(--brand-navy) active:bg-(--brand-teal-26) active:text-(--brand-navy-deep)"
                    }`}
                    aria-current={isRouteActive(pathname, link.href, link.match) ? "page" : undefined}
                    onClick={onClose}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default MobileMenu;
