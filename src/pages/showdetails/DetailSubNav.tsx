import { useEffect, useState } from "react";
import { DETAIL_LAYOUT, SUB_NAV_DEFINITIONS } from "./productPageConfig";
import type { DetailSection } from "./sectionTypes";

type DetailSubNavProps = {
  sections: DetailSection[];
  expanded: boolean;
  onExpand: () => void;
};

export const DetailSubNav = ({ sections, expanded, onExpand }: DetailSubNavProps) => {
  const [activeNav, setActiveNav] = useState("");

  const navItems: { id: string; label: string }[] = [];
  for (const definition of SUB_NAV_DEFINITIONS) {
    const match = sections.find(
      (section) => definition.match(section) && !navItems.some((item) => item.id === section.id),
    );
    if (match) navItems.push({ id: match.id, label: definition.label });
  }
  const navKey = navItems.map((item) => item.id).join("|");

  useEffect(() => {
    if (navItems.length === 0) return;
    const updateActive = () => {
      let current = navItems[0].id;
      let closestTop = -Infinity;
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top;
        if (top <= 220 && top > closestTop) {
          closestTop = top;
          current = item.id;
        }
      }
      setActiveNav(current);
    };
    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener("scroll", updateActive);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navKey, expanded]);

  const goToSection = (id: string) => {
    setActiveNav(id);
    const scroll = () => {
      const element = document.getElementById(id);
      if (!element) return;
      const nav = document.querySelector<HTMLElement>('nav[aria-label="On this page"]');
      const offset = (nav?.getBoundingClientRect().bottom ?? 140) + 14;
      const top = window.scrollY + element.getBoundingClientRect().top - offset;
      window.history.replaceState(null, "", `#${id}`);
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    };
    if (document.getElementById(id)) {
      scroll();
    } else {
      onExpand();
      window.setTimeout(scroll, 120);
    }
  };

  if (navItems.length <= 1) return null;

  return (
    <nav aria-label="On this page" className={DETAIL_LAYOUT.subNav.wrapper}>
      <div className={DETAIL_LAYOUT.subNav.inner}>
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                goToSection(item.id);
              }}
              className={`${DETAIL_LAYOUT.subNav.linkBase} ${
                isActive ? DETAIL_LAYOUT.subNav.linkActive : DETAIL_LAYOUT.subNav.linkInactive
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
};
