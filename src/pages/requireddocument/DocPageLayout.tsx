import { Fragment, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  FolderOpen,
  Landmark,
  Layers,
  ListChecks,
  Search,
  Zap,
  type LucideIcon,
} from "lucide-react";
import ApplicationModal from "../../components/modals/ApplicationModal";
import { DetailBanner } from "../../components/common/DetailBanner";
import Button from "../../components/ui/Button";
import useSEO from "../../hooks/useSEO";
import defaultBannerBg from "../../assets/bg.webp";
import processBg from "../../assets/personal-loan/step-image.webp";
import { LOAN_MENU } from "../../constants/loanRoutes";

export interface DocSection {
  id: string;
  title: string;
  docs: { name: string; note?: string }[];
}

interface Props {
  loanName: string;
  breadcrumb: string;
  bannerBg?: string;
  sections: DocSection[];
  applySlug: string;
  currentSlug: string;
  productOptions: readonly { slug: string; label: string }[];
}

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

const PAGE_CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10";

const ChecklistCard = ({ section, index }: { section: DocSection; index: number }) => {
  const dense = section.docs.length > 4;

  return (
    <article
      id={`doc-${section.id}`}
      aria-labelledby={`doc-${section.id}-title`}
      className="scroll-mt-[calc(var(--header-h)+1.5rem)] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)]"
    >
      <header className="flex items-center gap-2.5 border-b border-slate-200/70 bg-slate-50/70 px-3 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-xl bg-(--brand-navy)/8 text-[11px] font-extrabold tracking-wide text-(--brand-navy) sm:size-9 sm:text-xs"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3
          id={`doc-${section.id}-title`}
          className="min-w-0 flex-1 text-sm font-bold leading-snug text-slate-900 sm:text-base"
        >
          {section.title}
        </h3>
        <span className="shrink-0 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600 sm:px-2.5 sm:py-1 sm:text-[11px]">
          {section.docs.length} {section.docs.length === 1 ? "doc" : "docs"}
        </span>
      </header>

      <ul className={`grid gap-1 px-2 py-2 sm:px-3 sm:py-3 ${dense ? "xl:grid-cols-2 xl:gap-x-3" : ""}`}>
        {section.docs.map((doc, docIndex) => (
          <li
            key={`${doc.name}-${docIndex}`}
            className="flex items-start gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-slate-50/80"
          >
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-(--brand-teal)/15 text-(--brand-teal-deep)"
            >
              <Check size={13} strokeWidth={3} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-relaxed text-slate-800">{doc.name}</p>
              {doc.note ? (
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{doc.note}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
};

const DocPageLayout = ({
  loanName,
  breadcrumb,
  bannerBg,
  sections,
  applySlug,
  currentSlug,
  productOptions,
}: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const bg = bannerBg ?? defaultBannerBg;
  const totalDocs = sections.reduce((total, section) => total + section.docs.length, 0);
  const breadcrumbHref = LOAN_MENU.find(
    (item) => item.documents === `/requireddocument/${currentSlug}`,
  )?.detail;

  useSEO({
    title: `Required Documents for ${loanName}`,
    description: `Complete document checklist for a ${loanName.toLowerCase()} application with Indexia Finance — KYC, address proof, income documents and more.`,
    path: `/requireddocument/${applySlug}`,
  });

  const productSwitcher = (
    <div className="text-left">
      <label
        htmlFor="doc-product-select"
        className="flex items-center gap-1.5 px-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-100/80"
      >
        <Layers size={12} strokeWidth={2.4} aria-hidden="true" className="text-(--brand-teal)" />
        Change product
      </label>
      <div className="group relative mt-1.5">
        <select
          id="doc-product-select"
          value={currentSlug}
          onChange={(event) => navigate(`/requireddocument/${event.target.value}`)}
          className="min-h-11 w-full cursor-pointer appearance-none rounded-xl border border-white/20 bg-white/10 py-2.5 pl-3 pr-9 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-200 hover:border-(--brand-teal)/70 hover:bg-white/15 focus:border-(--brand-teal) focus:bg-slate-900/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:pl-3.5 sm:pr-10 sm:text-sm"
        >
          {productOptions.map((option) => (
            <option key={option.slug} value={option.slug} className="bg-slate-900 text-white">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          strokeWidth={2.6}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--brand-yellow) transition-transform duration-200 group-focus-within:rotate-180 sm:right-3.5"
        />
      </div>
    </div>
  );

  return (
    <>
      <DetailBanner
        loanName={loanName}
        breadcrumb={breadcrumb}
        breadcrumbHref={breadcrumbHref}
        bannerTitle="Document Checklist"
        bannerTagline="Now, Right Bank will come at your doorstep"
        bannerBg={bg}
        heroTitle={
          <>
            Required Documents For <span className="text-(--brand-yellow)">{loanName}</span>
          </>
        }
        productSwitcher={productSwitcher}
        onApply={() => setIsModalOpen(true)}
      />

      {/* CONTENT */}
      <section
        aria-labelledby="doc-checklist-heading"
        className="bg-linear-to-b from-slate-50 via-white to-white py-8 sm:py-10 md:py-14"
      >
        <div className={PAGE_CONTAINER}>
          <div className="mb-6 max-w-3xl sm:mb-8">
            <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-(--brand-navy) sm:text-xs">
              <ListChecks size={16} strokeWidth={2.2} aria-hidden="true" />
              Document Checklist
            </p>
            <h2
              id="doc-checklist-heading"
              className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-(--text-strong) max-[359px]:text-[1.35rem] sm:text-3xl"
            >
              Required Documents For <span className="text-(--brand-teal-deep)">{loanName}</span>
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
                <FolderOpen size={14} strokeWidth={2.2} className="text-(--brand-teal-deep)" aria-hidden="true" />
                {sections.length} sections
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
                <FileCheck2 size={14} strokeWidth={2.2} className="text-(--brand-teal-deep)" aria-hidden="true" />
                {totalDocs} documents
              </span>
            </div>
          </div>

          <div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
            <div className="min-w-0 space-y-4 sm:space-y-5">
              {sections.map((section, sectionIndex) => (
                <ChecklistCard key={section.id} section={section} index={sectionIndex} />
              ))}
            </div>

            <aside className="hidden lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:block">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)] overscroll-contain sm:p-5 lg:max-h-[calc(100dvh-var(--header-h)-3rem)] lg:overflow-y-auto">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-lg bg-(--brand-teal)/15 text-(--brand-teal-deep)"
                  >
                    <ListChecks size={16} strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900">Checklist overview</p>
                    <p className="text-xs text-slate-500">
                      {sections.length} sections · {totalDocs} documents
                    </p>
                  </div>
                </div>

                <nav aria-label="Document sections" className="mt-4 flex flex-col gap-1">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#doc-${section.id}`}
                      title={section.title}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-(--brand-navy)"
                    >
                      <span className="min-w-0 flex-1 truncate">{section.title}</span>
                      <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-500">
                        {section.docs.length}
                      </span>
                    </a>
                  ))}
                </nav>

                <div className="mt-5 border-t border-slate-200/80 pt-4">
                  <Button type="button" variant="teal" fullWidth onClick={() => setIsModalOpen(true)}>
                    <Zap size={16} strokeWidth={2.4} aria-hidden="true" />
                    Apply Now
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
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
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-sky-100 backdrop-blur-sm sm:text-xs">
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
              className="mx-auto mt-4 block h-1 w-20 rounded-full shadow-[0_2px_8px_rgba(38,174,144,0.35)]"
              style={{ background: "linear-gradient(90deg, var(--brand-teal), var(--brand-yellow), var(--brand-navy))" }}
            />
          </div>

          <ol className="mt-8 flex flex-col gap-4 sm:mt-9 lg:flex-row lg:items-stretch lg:gap-0">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Fragment key={step.num}>
                  <li className="flex min-w-0 flex-1">
                    <article className="flex h-full w-full min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/55 p-4 shadow-[0_18px_40px_-26px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-(--brand-teal)/40 sm:p-5">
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

      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={loanName}
      />
    </>
  );
};

export default DocPageLayout;
