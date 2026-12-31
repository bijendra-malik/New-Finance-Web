import SectionEyebrow from "../../components/common/SectionEyebrow";
import { QUICK_POINTERS } from "./improveCreditScoreData";

/** Sticky summary rail: page intro plus the three quick pointers. */
const ImproveScoreAside = () => (
  <aside className="[@media(min-width:1024px)_and_(min-height:620px)]:sticky [@media(min-width:1024px)_and_(min-height:620px)]:top-[calc(var(--header-h)+0.75rem)]">
    <header>
      <SectionEyebrow>For a declined application</SectionEyebrow>
      <h2 className="mt-2 text-[22px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl">
        What Actually Moves Your Score
      </h2>
      <p className="mt-2 text-[13.5px] leading-6 text-slate-600">
        There is no legitimate way to jump a score overnight. The points below are the factors
        credit bureaus actually weigh, and each one is something you can start on this month.
        Most improvements show up within three to six months — corrected report errors can show
        up sooner.
      </p>
    </header>

    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <p className="border-b border-slate-100 bg-slate-50/70 px-3.5 py-2 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
        At a Glance
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1">
        {QUICK_POINTERS.map(({ icon: Icon, title, copy }) => (
          <li
            key={title}
            className="flex items-start gap-2.5 border-t border-slate-100 px-3.5 py-2.5 first:border-t-0 md:border-t-0 md:border-l md:border-slate-100 md:px-4 md:py-3.5 md:first:border-l-0 lg:border-t lg:border-l-0 lg:border-slate-100 lg:px-3.5 lg:py-2.5 lg:first:border-t-0"
          >
            <span
              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-(--brand-teal-14) text-(--brand-teal-deep) ring-1 ring-(--brand-teal)/20"
              aria-hidden="true"
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
            <p className="text-xs leading-5 text-slate-600">
              <span className="font-bold text-slate-800">{title}:</span> {copy}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </aside>
);

export default ImproveScoreAside;
