import { useContext } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ClipboardCheck, Gauge, type LucideIcon } from "lucide-react";
import { ApplyModalContext } from "../../context/applyModalContext";
import { IconBadge } from "./sectionPrimitives";

export const ApplyActionCards = ({ to }: { to?: string }) => {
  const openApply = useContext(ApplyModalContext);
  const cardClass =
    "group relative flex min-h-36 h-full w-full cursor-pointer flex-col justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white to-sky-50/60 p-5 text-left shadow-[0_16px_36px_-28px_rgba(6,43,70,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-(--brand-navy)/30 hover:shadow-[0_24px_44px_-28px_rgba(6,43,70,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2";

  const cardBody = (icon: LucideIcon, title: string, description: string, label: string) => (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-(--brand-teal)/10 transition-transform duration-500 group-hover:scale-125"
      />
      <div className="relative mb-4 flex items-center justify-between">
        <IconBadge icon={icon} size="lg" />
        <ArrowUpRight
          size={20}
          className="text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--brand-navy)"
          aria-hidden="true"
        />
      </div>
      <h3 className="relative mb-1.5 text-base font-bold text-slate-900">{title}</h3>
      <p className="relative text-sm leading-relaxed text-slate-600">{description}</p>
      <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-(--brand-navy)">
        {label}
        <ArrowUpRight size={13} strokeWidth={2.4} aria-hidden="true" />
      </span>
    </>
  );

  return (
    <div className={`grid h-full auto-rows-fr gap-4 ${to ? "md:grid-cols-2 lg:grid-cols-1" : ""}`}>
      <button type="button" onClick={openApply} className={cardClass}>
        {cardBody(ClipboardCheck, "Apply Now", "Start your online application in a few simple steps.", "Start application")}
      </button>
      {to ? (
        <Link to={to} className={cardClass}>
          {cardBody(Gauge, "Check Eligibility", "Get an indicative range for your profile before you apply.", "Open tool")}
        </Link>
      ) : null}
    </div>
  );
};
