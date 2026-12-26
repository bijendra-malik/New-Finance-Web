import { useEffect, useRef, useState } from "react";
import { FAQ_GROUPS } from "../../constants/faqs";

export const faqSectionId = (groupId: string) => `faq-section-${groupId}`;
export const faqHeadingId = (groupId: string) => `faq-group-${groupId}`;

/** Tracks the active FAQ group, scroll-spy and accessible section jumps. */
export function useFaqNavigation() {
  const [activeSection, setActiveSection] = useState(FAQ_GROUPS[0].id);
  const scrollLock = useRef<string | null>(null);
  const lockTimer = useRef<number | undefined>(undefined);

  // Highlight the section that is in view while the page scrolls.
  useEffect(() => {
    let frame = 0;
    const sections = FAQ_GROUPS
      .map((group) => ({ id: group.id, element: document.getElementById(faqSectionId(group.id)) }))
      .filter(
        (section): section is { id: string; element: HTMLElement } => section.element !== null,
      );
    if (!sections.length) return;

    const header = document.querySelector("header");

    const update = () => {
      frame = 0;
      if (scrollLock.current) return;

      // Sections land 1rem below the fixed header plus their scroll margin (4rem).
      const headerH = header ? header.getBoundingClientRect().height : 0;
      const threshold = headerH + 88;

      let current = FAQ_GROUPS[0].id;
      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= threshold) {
          current = section.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = FAQ_GROUPS[FAQ_GROUPS.length - 1].id;
      }
      setActiveSection((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const start = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(start);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(
    () => () => {
      if (lockTimer.current !== undefined) window.clearTimeout(lockTimer.current);
    },
    [],
  );

  const goToSection = (id: string) => {
    setActiveSection(id);
    scrollLock.current = id;
    if (lockTimer.current !== undefined) window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      scrollLock.current = null;
      lockTimer.current = undefined;
      // Let the scroll spy settle on the section the page now rests at.
      window.dispatchEvent(new Event("scroll"));
    }, 800);

    const target = document.getElementById(faqSectionId(id));
    if (!target) return;
    // Focus the section heading first so keyboard and screen reader users land there,
    // then scroll without focus cancelling the smooth motion.
    target.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return { activeSection, goToSection };
}
