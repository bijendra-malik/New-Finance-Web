import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";
import { NAV_LINKS, dropdownColumns, isRouteActive, type NavItem } from "./headerNavigation";

interface DesktopNavProps {
  pathname: string;
  openDropdown: string | null;
  onOpenDropdown: (dropdown: string | null) => void;
}

const DesktopNav = ({ pathname, openDropdown, onOpenDropdown }: DesktopNavProps) => {
  const isActive = (link: NavItem) => isRouteActive(pathname, link.href, link.match);

  return (
    <nav className="order-2 hidden text-slate-600 xl:block">
      <ul className="flex items-center gap-1 text-[13px]">
        {NAV_LINKS.map((link) =>
          link.dropdown ? (
            <li
              key={link.label}
              className="relative"
              onMouseEnter={() => onOpenDropdown(link.dropdown!)}
              onMouseLeave={() => onOpenDropdown(null)}
              onFocus={() => onOpenDropdown(link.dropdown!)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  onOpenDropdown(null);
                }
              }}
            >
              {/* Non-clickable dropdown trigger — opens on hover (desktop) */}
              <span
                role="button"
                tabIndex={0}
                aria-haspopup="true"
                aria-expanded={openDropdown === link.dropdown}
                onClick={(event) => event.preventDefault()}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onOpenDropdown(openDropdown === link.dropdown ? null : link.dropdown!);
                  } else if (event.key === "Escape") {
                    onOpenDropdown(null);
                  }
                }}
                aria-current={isActive(link) ? "page" : undefined}
                className={`nav-link flex select-none items-center gap-1${isActive(link) ? " is-active" : ""}`}
              >
                {link.label}
                <ChevronDown
                  size={12}
                  strokeWidth={2.4}
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${openDropdown === link.dropdown ? "rotate-180" : ""
                    }`}
                />
              </span>

              {/* Mega dropdown */}
              <div
                className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-300 ${openDropdown === link.dropdown
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-2 opacity-0"
                  }`}
              >
                <div className="w-[min(42rem,calc(100vw-3rem))] rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl">
                  <p className="mb-4 text-[10.5px] font-bold uppercase tracking-[0.16em] text-(--brand-teal)">
                    {link.dropdown === "loans" ? "Loan Products" : "Loan Eligibility"}
                  </p>
                  <div className="grid max-h-[min(70vh,calc(100vh-9rem))] grid-cols-3 gap-x-6 overflow-y-auto">
                    {dropdownColumns(link.dropdown).map((column, columnIndex) => (
                      <div key={columnIndex} className="flex flex-col gap-y-1">
                        {column.map((item) => (
                          <Link
                            key={item.key}
                            to={item.to}
                            onClick={() => onOpenDropdown(null)}
                            aria-current={pathname === item.to ? "page" : undefined}
                            className={`loan-item py-2 text-[12.5px] ${pathname === item.to
                                ? "font-bold text-(--brand-navy)"
                                : "text-slate-600"
                              }`}
                          >
                            <ChevronRight
                              size={16}
                              strokeWidth={2.4}
                              aria-hidden="true"
                              className="arrow-icon"
                            />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ) : (
            <li key={link.label}>
              <Link
                to={link.href}
                aria-current={isActive(link) ? "page" : undefined}
                className={`nav-link${isActive(link) ? " is-active" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
};

export default DesktopNav;
