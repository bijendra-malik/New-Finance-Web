import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useHeavyMediaAllowed } from "../../hooks/useHeavyMediaAllowed";
import WebmLogo from "../../assets/main-logo.webm";
import LogoAlphaWebp from "../../assets/main-logo-alpha.webp";
import {
  APPLICATION_STATUS_LINK,
  FRANCHISEE_LOGIN_LINK,
  NAV_LINKS,
  dropdownColumns,
  isRouteActive,
} from "./headerNavigation";
import MobileMenu from "./MobileMenu";
import "./header.css";

const isRealSafari = /^((?!chrome|android|crios|fxios|edg|opr).)*safari/i.test(
  navigator.userAgent
);

const Header = () => {
  const logoVideoReady = useHeavyMediaAllowed() && !isRealSafari;
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const getFocusable = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    const focusTimer = window.setTimeout(() => getFocusable()[0]?.focus(), 40);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setOpenMobileDropdown(null);
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const menuButton = menuButtonRef.current;
    document.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      menuButton?.focus();
    };
  }, [mobileMenuOpen]);

  useBodyScrollLock(mobileMenuOpen);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenMobileDropdown(null);
  };

  return (
    <>
      <header
        className="fixed top-0 h-(--header-h) w-full border-b"
        style={{
          zIndex: "var(--z-header)",
          background: "linear-gradient(90deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.55) 100%)",
          backdropFilter: "blur(14px) saturate(1.4)",
          WebkitBackdropFilter: "blur(14px) saturate(1.4)",
          borderColor: "rgba(255,255,255,0.45)",
          boxShadow: "0 4px 24px rgba(15,23,42,0.08)",
        }}
      >
        <div className="hdr-row flex h-24 items-center justify-between px-5 xl:justify-center xl:gap-x-12 2xl:gap-x-16">
          {/* Logo Section — pinned left */}
          <Link to="/" className="relative order-1 flex h-24 w-48 shrink-0 items-center justify-center">
            {logoVideoReady ? (
              <video
                src={WebmLogo}
                className="absolute left-1/2 top-1/2 h-24 w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              <img
                src={LogoAlphaWebp}
                alt="Indexia Finance"
                decoding="async"
                className="absolute left-1/2 top-1/2 h-24 w-auto max-w-none -translate-x-1/2 -translate-y-1/2 p-4"
              />
            )}
          </Link>

          {/* Hamburger (small screens) — pinned right */}
          <div className="order-3 flex items-center gap-2">
            <div className="hidden items-center gap-2 xl:flex">
              <Link
                to={FRANCHISEE_LOGIN_LINK.href}
                aria-current={isRouteActive(pathname, FRANCHISEE_LOGIN_LINK.href) ? "page" : undefined}
                className={`header-action header-action-login${isRouteActive(pathname, FRANCHISEE_LOGIN_LINK.href) ? " is-active" : ""}`}
              >
                Franchisee Login
              </Link>
              <Link
                to={APPLICATION_STATUS_LINK.href}
                aria-current={isRouteActive(pathname, APPLICATION_STATUS_LINK.href) ? "page" : undefined}
                className={`header-action header-action-status${isRouteActive(pathname, APPLICATION_STATUS_LINK.href) ? " is-active" : ""}`}
              >
                Check Application Status
              </Link>
            </div>
            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-slate-700 transition-all duration-150 hover:bg-slate-900/5 hover:text-(--brand-navy) active:bg-slate-900/10 active:text-(--brand-navy-deep) xl:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {mobileMenuOpen ? <X size={22} strokeWidth={2.2} /> : <Menu size={22} strokeWidth={2.2} />}
            </button>
          </div>

          {/* Navigation Section - Desktop Only, centered */}
          <nav className="order-2 hidden xl:block text-slate-600 font-medium">
            <ul className="flex items-center text-[13px] gap-1">
              {NAV_LINKS.map((link) =>
                link.dropdown ? (
                  <li
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.dropdown!)}
                    onMouseLeave={() => setOpenDropdown(null)}
                    onFocus={() => setOpenDropdown(link.dropdown!)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setOpenDropdown(null);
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
                          setOpenDropdown(openDropdown === link.dropdown ? null : link.dropdown!);
                        } else if (event.key === "Escape") {
                          setOpenDropdown(null);
                        }
                      }}
                      aria-current={isRouteActive(pathname, link.href, link.match) ? "page" : undefined}
                      className={`nav-link flex items-center gap-1 select-none${isRouteActive(pathname, link.href, link.match) ? " is-active" : ""
                        }`}
                    >
                      {link.label}
                      <svg
                        className={`h-3 w-3 transition-transform duration-300 ${openDropdown === link.dropdown ? "rotate-180" : ""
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
                    </span>

                    {/* Mega dropdown */}
                    <div
                      className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-300 ${openDropdown === link.dropdown
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2"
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
                                  onClick={() => setOpenDropdown(null)}
                                  aria-current={pathname === item.to ? "page" : undefined}
                                  className={`loan-item py-2 text-[12.5px] ${pathname === item.to
                                      ? "font-bold text-(--brand-navy)"
                                      : "text-slate-600"
                                    }`}
                                >
                                  <svg className="arrow-icon" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L10.745 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                                  </svg>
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
                      aria-current={isRouteActive(pathname, link.href, link.match) ? "page" : undefined}
                      className={`nav-link${isRouteActive(pathname, link.href, link.match) ? " is-active" : ""}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>
      </header>

      <MobileMenu
        open={mobileMenuOpen}
        pathname={pathname}
        openDropdown={openMobileDropdown}
        drawerRef={drawerRef}
        onToggleDropdown={(dropdown) =>
          setOpenMobileDropdown(openMobileDropdown === dropdown ? null : dropdown)
        }
        onClose={closeMobileMenu}
      />
    </>
  );
};

export default Header;
