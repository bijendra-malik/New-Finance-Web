import type { CSSProperties } from "react";

export const CARD = "rounded-2xl bg-white ring-1 ring-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)]";

export const CARD_HOVER =
  "transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(6,106,156,0.4)] hover:ring-(--brand-teal-33) motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export const ICON_TILE = "flex shrink-0 items-center justify-center rounded-xl text-white";

export const TILE_GRADIENT: CSSProperties = {
  background: "linear-gradient(135deg,#26ae90,var(--brand-navy))",
};

export const TILE_GRADIENT_NAVY: CSSProperties = {
  background: "linear-gradient(135deg,var(--brand-navy),var(--brand-navy-deep))",
};

export const PRIMARY_BUTTON_BG: CSSProperties = {
  background: "linear-gradient(135deg,var(--brand-navy) 0%,var(--brand-teal) 100%)",
};
