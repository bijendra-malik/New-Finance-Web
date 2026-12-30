import HeroShell, { HERO_HEADING } from "./hero/HeroShell";
import HeroBreadcrumb from "./hero/HeroBreadcrumb";

interface PageBannerProps {
  breadcrumb: string;
  title?: string;
  highlight?: string;
  titleParts?: { text: string; accent?: boolean }[];
  tagline?: string;
}

const PageBanner = ({ breadcrumb, title, highlight, titleParts, tagline }: PageBannerProps) => (
  <HeroShell className="min-h-60">
    <HeroBreadcrumb label={breadcrumb} />

    <h1 className={`${HERO_HEADING} wrap-break-word`}>
      {titleParts
        ? titleParts.map((part, index) => (
          <span
            key={`${part.text}-${index}`}
            style={part.accent ? { color: "var(--brand-yellow)" } : undefined}
          >
            {part.text}
            {index < titleParts.length - 1 ? " " : ""}
          </span>
        ))
        : <>{title}{" "}{highlight && <span style={{ color: "var(--brand-yellow)" }}>{highlight}</span>}</>}
    </h1>

    {tagline && (
      <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-sky-100/85 sm:mt-4 sm:text-base">
        {tagline}
      </p>
    )}
  </HeroShell>
);

export default PageBanner;
