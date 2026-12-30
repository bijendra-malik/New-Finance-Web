import type { ReactNode } from "react";

export const HERO_HEADING =
  "text-balance text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-white max-[359px]:text-[1.55rem] sm:text-4xl md:text-5xl";

const GRADIENT_FLAT = "linear-gradient(115deg, #05202f 0%, #066a9c 56%, #0f7f7a 100%)";
const GRADIENT_OVERLAY =
  "linear-gradient(112deg, rgba(5,22,46,0.97) 0%, rgba(11,55,94,0.93) 46%, rgba(16,96,146,0.72) 100%)";
const GRID_TEXTURE = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
  maskImage: "radial-gradient(ellipse at 72% 35%, #000 0%, transparent 76%)",
  WebkitMaskImage: "radial-gradient(ellipse at 72% 35%, #000 0%, transparent 76%)",
};

type HeroShellProps = {
  image?: string;
  className?: string;
  children: ReactNode;
};

const HeroShell = ({ image, className = "", children }: HeroShellProps) => (
  <section
    className={`relative mt-(--header-h) flex w-full items-center overflow-hidden bg-(--brand-navy) ${className}`}
  >
    {image ? (
      <>
        <div
          aria-hidden="true"
          className="absolute inset-0 scale-[1.03] bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: GRADIENT_OVERLAY }} />
      </>
    ) : (
      <>
        <div aria-hidden="true" className="absolute inset-0" style={{ background: GRADIENT_FLAT }} />
        <div aria-hidden="true" className="absolute inset-0 opacity-15" style={GRID_TEXTURE} />
      </>
    )}

    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ background: "linear-gradient(90deg, var(--brand-yellow), var(--brand-teal), transparent)" }}
      />
      <div className="absolute -right-24 -top-24 size-72 rounded-full bg-(--brand-teal)/25 blur-3xl" />
    </div>

    <div className="section-inner relative z-(--z-raised) py-8 sm:py-10 md:py-14">{children}</div>
  </section>
);

export default HeroShell;
