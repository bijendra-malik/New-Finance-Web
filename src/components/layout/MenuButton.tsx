import type { RefObject } from "react";
import { Menu, X } from "lucide-react";

interface MenuButtonProps {
  open: boolean;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onToggle: () => void;
}

/** Hamburger button that morphs between the menu and close icons. */
const MenuButton = ({ open, triggerRef, onToggle }: MenuButtonProps) => (
  <button
    type="button"
    ref={triggerRef}
    onClick={onToggle}
    className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl transition-all duration-200 ease-out active:scale-90 motion-reduce:active:scale-100 xl:hidden ${
      open
        ? "bg-(--brand-teal-14) text-(--brand-navy) ring-1 ring-(--brand-teal-33)"
        : "text-slate-700 hover:bg-slate-900/5 hover:text-(--brand-navy) active:bg-slate-900/10 active:text-(--brand-navy-deep)"
    }`}
    aria-label={open ? "Close menu" : "Open menu"}
    aria-expanded={open}
    aria-controls="mobile-nav"
  >
    <span aria-hidden="true" className="relative grid h-5.5 w-5.5 place-items-center">
      <Menu
        size={22}
        strokeWidth={2.2}
        className={`absolute transition-all duration-300 ease-out motion-reduce:transition-none ${
          open ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      />
      <X
        size={22}
        strokeWidth={2.2}
        className={`absolute transition-all duration-300 ease-out motion-reduce:transition-none ${
          open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
        }`}
      />
    </span>
  </button>
);

export default MenuButton;
