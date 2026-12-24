import { Fragment } from "react";
import {
  BadgeCheck,
  ClipboardCheck,
  FolderOpen,
  Landmark,
  Search,
  type LucideIcon,
} from "lucide-react";
import processBg from "../../../assets/personal-loan/step-image.webp";
import { PAGE_CONTAINER } from "../pageContainer";

const steps: { num: string; title: string; desc: string; icon: LucideIcon }[] = [
  {
    num: "01",
    title: "Fill Application Form",
    desc: "Fill out our quick online form with your basic details and loan requirement.",
    icon: ClipboardCheck,
  },
  {
    num: "02",
    title: "Document Collection",
    desc: "Upload or submit the required documents listed below for your loan type.",
    icon: FolderOpen,
  },
  {
    num: "03",
    title: "Verification",
    desc: "Our team verifies your application and documents within 24 hours.",
    icon: Search,
  },
  {
    num: "04",
    title: "Approval",
    desc: "Get instant confirmation once your application clears verification.",
    icon: BadgeCheck,
  },
  {
    num: "05",
    title: "Loan Disbursement",
    desc: "Approved amount is credited directly to your bank account.",
    icon: Landmark,
  },
];

/** Dark background section with the 5 loan steps. */
const HowItWorks = () => (
  <section
    aria-labelledby="how-it-works-heading"
    className="relative w-full border-t border-slate-200/70 py-10 sm:py-12 md:py-16"
    style={{
      backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), url(${processBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div className={PAGE_CONTAINER}>
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] backdrop-blur-sm sm:text-xs text-(--brand-yellow)">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-(--brand-teal)" />
          How It Works
          <span aria-hidden="true" className="size-1.5 rounded-full bg-(--brand-teal)" />
        </p>
        <h2
          id="how-it-works-heading"
          className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
        >
          5 Simple Steps to Your Loan
        </h2>
        <span
          aria-hidden="true"
          className="mx-auto mt-4 block h-1 w-30 rounded-full shadow-[0_2px_8px_rgba(38,174,144,0.35)]"
          style={{ background: "linear-gradient(90deg, var(--brand-teal), var(--brand-yellow), var(--brand-navy))" }}
        />
      </div>

      <ol className="mt-8 flex flex-col gap-4 sm:mt-9 lg:flex-row lg:items-stretch lg:gap-0">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <Fragment key={step.num}>
              <li className="flex min-w-0 flex-1">
                <article className="flex h-full w-full min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-white/10 bg-slate-900/55 p-4 shadow-[0_18px_40px_-26px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-(--brand-teal)/40 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-sky-100/90">
                      Step {step.num}
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-linear-to-br from-(--brand-teal)/30 via-white/5 to-white/10 text-white">
                      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold leading-snug text-white sm:text-base">{step.title}</h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-sky-100/70 sm:text-sm">{step.desc}</p>
                  <span
                    aria-hidden="true"
                    className="mt-4 block h-1 w-full rounded-full bg-linear-to-r from-(--brand-teal) via-(--brand-teal) to-(--brand-yellow)"
                  />
                </article>
              </li>

              {idx < steps.length - 1 && (
                <li
                  aria-hidden="true"
                  className="hidden w-8 shrink-0 items-center justify-center lg:flex xl:w-9"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 5l7 7-7 7"
                      stroke="rgba(255,255,255,0.5)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </div>
  </section>
);

export default HowItWorks;
