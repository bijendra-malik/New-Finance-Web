import { useCallback, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useHeavyMediaAllowed } from "../../hooks/useHeavyMediaAllowed";
import WebmLogo from "../../assets/main-logo.webm";
import LogoAlphaWebp from "../../assets/main-logo-alpha.webp";
import {
  APPLICATION_STATUS_LINK,
  FRANCHISEE_LOGIN_LINK,
  isRouteActive,
  type NavItem,
} from "./headerNavigation";
import DesktopNav from "./DesktopNav";
import MenuButton from "./MenuButton";
import MobileMenu from "./MobileMenu";
import { useMobileMenuFocus } from "./useMobileMenuFocus";
import "./header.css";

const isRealSafari = /^((?!chrome|android|crios|fxios|edg|opr).)*safari/i.test(
  navigator.userAgent
);

const HeaderAction = ({
  link,
  className,
  pathname,
}: {
  link: NavItem;
  className: string;
  pathname: string;
}) => {
  const active = isRouteActive(pathname, link.href);
  return (
    <Link
      to={link.href}
      aria-current={active ? "page" : undefined}
      className={`header-action ${className}${active ? " is-active" : ""}`}
    >
      {link.label}
    </Link>
  );
};

const Header = () => {
  const logoVideoReady = useHeavyMediaAllowed() && !isRealSafari;
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    setOpenMobileDropdown(null);
  }, []);

  useMobileMenuFocus(mobileMenuOpen, drawerRef, menuButtonRef, closeMobileMenu);
  useBodyScrollLock(mobileMenuOpen);

  return (
    <>
      <header
        className="fixed top-0 h-(--header-h) w-full"
        style={{
          zIndex: "var(--z-header)",
          background: "linear-gradient(90deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.55) 100%)",
          backdropFilter: "blur(14px) saturate(1.4)",
          WebkitBackdropFilter: "blur(14px) saturate(1.4)",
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

          {/* Actions + hamburger (small screens) — pinned right */}
          <div className="order-3 flex items-center gap-2">
            <div className="hidden items-center gap-2 xl:flex">
              <HeaderAction
                link={FRANCHISEE_LOGIN_LINK}
                className="header-action-login"
                pathname={pathname}
              />
              <HeaderAction
                link={APPLICATION_STATUS_LINK}
                className="header-action-status"
                pathname={pathname}
              />
            </div>
            <MenuButton
              open={mobileMenuOpen}
              triggerRef={menuButtonRef}
              onToggle={() => setMobileMenuOpen((open) => !open)}
            />
          </div>

          {/* Navigation Section - Desktop Only, centered */}
          <DesktopNav
            pathname={pathname}
            openDropdown={openDropdown}
            onOpenDropdown={setOpenDropdown}
          />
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
