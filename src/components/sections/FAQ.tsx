// How We Work + FAQ
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Minus, FileText, BadgeCheck, CreditCard, Files, BarChart3, Wallet, FilePenLine, ArrowRight, Check, ChevronDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { THEME } from "../../constants/theme";
import { DEFAULT_ELIGIBILITY_PATH, eligibilityPathForLoanKey } from "../../pages/eligibility/routes";
import eligibilityImage from "../../assets/LoanEligibility.webp";

// Lucide equivalents of the previous emoji markers (visual only — copy unchanged)
const STEP_ICONS: Record<string, LucideIcon> = { "📝": FilePenLine, "✅": BadgeCheck, "💳": CreditCard };
const FAQ_ICONS: Record<string, LucideIcon> = { "📝": FileText, "📄": Files, "📊": BarChart3, "💰": Wallet };

const STEPS = [
  { id: 1, title: "Apply Online", desc: "Share Basic Details & Loan Amount. Takes Under 2 Minutes — No Paperwork, No Hassle.", color: THEME.navy, icon: "📝", tag: "Step 1" },
  { id: 2, title: "Get Verified", desc: "Instant Eligibility & CIBIL Check. Our Smart System Verifies Documents In Real-Time.", color: THEME.teal, icon: "✅", tag: "Step 2" },
  { id: 3, title: "Funds Disbursement", desc: "Amount Disbursed To Your Account In 24–48 Hours. Safe, Secure & Direct Transfer.", color: THEME.dark, icon: "💳", tag: "Step 3" },
];

const FAQS = [
  { id: 1, q: "How Do I Apply For A Loan?", a: "Fill The Quick Form, Verify OTP, Complete Eligibility Check & Submit Docs. Approval In 48 Hours!", icon: "📝" },
  { id: 2, q: "Which Documents Are Required?", a: "Aadhar/PAN, Address Proof, Income Proof, 6 Months Bank Statements & Employment Letter.", icon: "📄" },
  { id: 3, q: "What Is CIBIL Score?", a: "A 3-Digit Number (300–900) Showing Creditworthiness. Higher Score = Better Rates & Faster Approval.", icon: "📊" },
  { id: 4, q: "What Is The Processing Fee?", a: "0.5% To 1.5% Of Loan Amount — Deducted From Approved Amount. Fully Transparent, No Hidden Charges.", icon: "💰" },
];

const ELIGIBILITY_PRODUCTS = [
  ["personal", "Personal Loan"],
  ["business", "Business Loan"],
  ["home", "Home Loan"],
  ["lap", "Loan Against Property"],
  ["vehicleLoan", "Vehicle Loan"],
  ["educationLoan", "Education Loan"],
  ["projectLoan", "Project Loan"],
  ["commercialPurchase", "Commercial Purchase"],
  ["workingCapital", "Working Capital"],
  ["leaseRentalDiscounting", "Lease Rental Discounting"],
  ["odCcLimit", "OD/CC Limit"],
  ["goldLoan", "Gold Loan"],
  ["loanAgainstShare", "Loan Against Share"],
] as const;

// ── Main ──────────────────────────────────────────────────────────────────────
const FAQ = () => {
  const navigate = useNavigate();
  const [expandedStep, setExpandedStep] = useState<number | null>(1);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(1);
  const [hoverStep, setHoverStep] = useState<number | null>(null);
  const [hoverFAQ, setHoverFAQ] = useState<number | null>(null);
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(false);
  const [selectedProductKey, setSelectedProductKey] = useState<string>(ELIGIBILITY_PRODUCTS[0][0]);
  const productPickerRef = useRef<HTMLDivElement>(null);
  const productTriggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectedProduct =
    ELIGIBILITY_PRODUCTS.find(([key]) => key === selectedProductKey) ?? ELIGIBILITY_PRODUCTS[0];

  const closeProductMenu = () => {
    setIsProductMenuOpen(false);
    productTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isProductMenuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (productPickerRef.current && !productPickerRef.current.contains(event.target as Node)) {
        setIsProductMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeProductMenu();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isProductMenuOpen]);

  const focusOption = (index: number) => {
    const clamped = Math.max(0, Math.min(index, ELIGIBILITY_PRODUCTS.length - 1));
    optionRefs.current[clamped]?.focus();
  };

  useEffect(() => {
    if (!isProductMenuOpen) return;
    const index = ELIGIBILITY_PRODUCTS.findIndex(([key]) => key === selectedProductKey);
    focusOption(index < 0 ? 0 : index);
  }, [isProductMenuOpen, selectedProductKey]);

  const handleSelectProduct = (productKey: string) => {
    setSelectedProductKey(productKey);
    closeProductMenu();
  };

  const handleProceed = () => {
    navigate(eligibilityPathForLoanKey(selectedProductKey) ?? DEFAULT_ELIGIBILITY_PATH);
  };

  return (
    <>
      {/* Bottom CTA Section — Check Loan Eligibility */}
      <div
        className="w-full relative overflow-visible bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${eligibilityImage})` }}
      >
        {/* Gradient overlay — same treatment as the required-document banners */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(120deg, rgba(14,30,60,0.92) 0%, rgba(27,108,168,0.80) 55%, rgba(30,144,255,0.55) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto grid max-w-6xl gap-9 px-6 py-14 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          {/* Left — heading and description */}
          <div className="text-center lg:text-left">
            <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Check Your{" "}
              <span style={{ color: THEME.yellow }}>Loan Eligibility</span>
            </h3>

            <span aria-hidden="true" className="mx-auto lg:mx-0 mt-5 flex w-fit items-center gap-1.5">
              <span className="block h-1 w-14 rounded-full" style={{ background: THEME.yellow }} />
              <span className="block h-1 w-12 rounded-full bg-(--brand-teal)" />
              <span className="block h-1 w-10 rounded-full bg-white" />
            </span>

            <p className="text-sm md:text-[15px] leading-relaxed text-white/85 mt-8 max-w-xl mx-auto lg:mx-0">
              Join thousands of satisfied customers who've unlocked their financial dreams.
              Fast approvals, transparent pricing, and exceptional support.
            </p>
          </div>

          {/* Right — white call-to-action card */}
          <div className="relative z-10">
            <div className="relative rounded-[28px] bg-white p-5 shadow-[0_34px_80px_-34px_rgba(6,23,48,0.75)] sm:p-6">
              {/* Top accent line */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 block overflow-hidden rounded-[28px]"
              >
                <span
                  className="block h-1.5 w-full"
                  style={{ background: `linear-gradient(90deg, ${THEME.yellow} 0%, #1e90ff 100%)` }}
                />
              </span>

              {/* Checklist — numbered rows with hairline dividers */}
              <ul className="divide-y divide-slate-200/80 text-left">
                {[
                  ["Instant Eligibility Check", "Know If You Qualify In Seconds"],
                  ["Quick Approval In 48 Hours", "Get Funds Directly To Your Account"],
                  ["Transparent Process", "Clear Steps At Every Stage"],
                ].map(([title, desc], i) => (
                  <li key={title} className="flex items-start gap-3.5 py-3.5 first:pt-1.5">
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-xl text-[12px] font-extrabold tabular-nums"
                      style={{ background: THEME.teal, color: "white" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-bold leading-snug" style={{ color: THEME.navy }}>
                        {title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">{desc}</span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Step 1 — choose a product, Step 2 — proceed to its page */}
              <div className="mt-5 text-left">
                <span
                  id="faq-product-label"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500"
                >
                  Choose A Product
                </span>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <div ref={productPickerRef} className="relative">
                      <button
                        ref={productTriggerRef}
                        type="button"
                        aria-haspopup="listbox"
                        aria-expanded={isProductMenuOpen}
                        aria-labelledby="faq-product-label faq-product-value"
                        onClick={() => setIsProductMenuOpen((open) => !open)}
                        onKeyDown={(event) => {
                          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                            event.preventDefault();
                            setIsProductMenuOpen(true);
                          }
                        }}
                        className="flex h-11 w-full items-center justify-between gap-3 rounded-xl border border-slate-300 bg-white px-3.5 text-left text-sm font-semibold text-[#0b2b3c] transition-colors duration-200 hover:border-(--brand-teal) focus-visible:border-(--brand-teal) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33)"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg"
                            style={{ background: "rgba(38,174,144,0.12)", color: "#0b7f74" }}
                          >
                            <Wallet size={15} strokeWidth={2.25} />
                          </span>
                          <span id="faq-product-value" className="truncate">
                            {selectedProduct[1]}
                          </span>
                        </span>
                        <ChevronDown
                          size={18}
                          strokeWidth={2.5}
                          aria-hidden="true"
                          className={`shrink-0 text-slate-500 transition-transform duration-200 ${isProductMenuOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {isProductMenuOpen && (
                        <div
                          role="listbox"
                          aria-label="Choose a loan product"
                          onKeyDown={(event) => {
                            const current = optionRefs.current.indexOf(
                              document.activeElement as HTMLButtonElement
                            );
                            if (event.key === "ArrowDown") {
                              event.preventDefault();
                              focusOption(current < 0 ? 0 : current + 1);
                            } else if (event.key === "ArrowUp") {
                              event.preventDefault();
                              focusOption(current < 0 ? 0 : current - 1);
                            } else if (event.key === "Home") {
                              event.preventDefault();
                              focusOption(0);
                            } else if (event.key === "End") {
                              event.preventDefault();
                              focusOption(ELIGIBILITY_PRODUCTS.length - 1);
                            } else if (event.key === "Tab") {
                              setTimeout(() => setIsProductMenuOpen(false), 0);
                            }
                          }}
                          className="mt-2 max-h-52 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_18px_38px_-16px_rgba(6,43,70,0.48)] sm:absolute sm:inset-x-0 sm:top-full sm:z-50"
                        >
                          {ELIGIBILITY_PRODUCTS.map(([key, label], index) => {
                            const active = key === selectedProductKey;
                            return (
                              <button
                                key={key}
                                ref={(node) => {
                                  optionRefs.current[index] = node;
                                }}
                                type="button"
                                role="option"
                                aria-selected={active}
                                tabIndex={-1}
                                onClick={() => handleSelectProduct(key)}
                                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors duration-150 ${active
                                    ? "bg-sky-50 text-(--brand-navy)"
                                    : "text-[#0b2b3c] hover:bg-sky-50 focus-visible:bg-sky-50"
                                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-teal-44)`}
                              >
                                <span className="truncate">{label}</span>
                                {active ? (
                                  <Check size={15} strokeWidth={3} aria-hidden="true" style={{ color: "#0b7f74" }} className="shrink-0" />
                                ) : (
                                  <ArrowRight size={15} aria-hidden="true" className="shrink-0 text-slate-400" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleProceed}
                    className="group inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-(--brand-yellow) px-5 text-sm font-bold text-[#0b2b3c] shadow-[0_14px_30px_-14px_rgba(6,78,140,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2 sm:w-auto"
                  >
                    Check Eligibility
                    <ArrowRight
                      size={18}
                      strokeWidth={2.5}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1 — How We Work + FAQ */}
      <section className="section-shell relative w-full overflow-hidden border-y border-slate-200/60 bg-(--surface-muted)">
        <div className="section-inner">

          {/* Heading */}
          <div className="mb-8 text-center md:mb-12">
            <h2
              id="how-we-work-title"
              className="text-3xl md:text-4xl font-extrabold tracking-tight"
              style={{ color: THEME.navy }}
            >
              How We Work?
            </h2>
            <p className="text-sm mx-auto mt-3 max-w-xl" style={{ color: THEME.gray }}>
              Three simple steps to get your loan approved — fast, secure, and fully online.
            </p>
          </div>

          {/* Two Column Grid */}
          <div className="grid lg:grid-cols-2 gap-5 lg:gap-8 items-start">

            {/* LEFT — Process steps */}
            <div
              className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs sm:p-5"
              onMouseLeave={() => setHoverStep(null)}
            >
              <div className="flex items-center gap-2.5 px-3 pt-1 pb-3">
                <div className="w-1 h-6 rounded-full" style={{ background: THEME.teal }} />
                <h3 className="text-lg font-bold" style={{ color: THEME.navy }}>Our Process</h3>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full ml-1"
                  style={{ background: "rgba(240,180,10,0.12)", color: THEME.dark }}
                >
                  3 Steps
                </span>
              </div>

              <div className="px-1 pb-2">
                {STEPS.map((step, i) => {
                  const active = expandedStep === step.id;
                  const hovered = hoverStep === step.id;
                  const StepIcon = STEP_ICONS[step.icon];
                  return (
                    <div key={step.id} className="flex gap-3">
                      {/* Timeline column */}
                      <div className="flex flex-col items-center pt-3 pb-1">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 transition-all duration-300"
                          style={{
                            background: active ? step.color : "rgba(255,255,255,0.9)",
                            color: active ? "#fff" : step.color,
                            border: `2px solid ${step.color}`,
                            boxShadow: active
                              ? `0 6px 14px color-mix(in srgb, ${step.color} 20%, transparent)`
                              : "none",
                          }}
                        >
                          {i + 1}
                        </div>
                        {i < STEPS.length - 1 && (
                          <div
                            className="flex-1 w-0.5 my-1 rounded-full"
                            style={{ background: active ? step.color : "#e2e8f0", minHeight: 28 }}
                          />
                        )}
                      </div>

                      {/* Content column */}
                      <div className="flex-1 min-w-0 border-b border-slate-100">
                        <button
                          type="button"
                          aria-expanded={active}
                          onClick={() => setExpandedStep(active ? null : step.id)}
                          onMouseEnter={() => setHoverStep(step.id)}
                          className="w-full flex items-center gap-3 py-3 text-left cursor-pointer"
                        >
                          <span
                            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300"
                            style={{
                              background: `color-mix(in srgb, ${step.color} 8%, transparent)`,
                              color: step.color,
                            }}
                          >
                            <StepIcon size={18} strokeWidth={2} />
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="text-[10px] font-bold uppercase tracking-widest block" style={{ color: step.color }}>
                              {step.tag}
                            </span>
                            <span className={`block font-bold text-[15px] leading-tight transition-colors duration-200${hovered && !active ? " underline decoration-2 underline-offset-4 decoration-(--brand-teal)" : ""}`}>
                              {step.title}
                            </span>
                          </span>
                          <span
                            className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                            style={{ background: active || hovered ? step.color : "#f1f5f9" }}
                          >
                            {active
                              ? <Minus size={13} color="#fff" />
                              : <Plus size={13} style={{ color: hovered ? "#fff" : "#94a3b8" }} />}
                          </span>
                        </button>

                        <div
                          aria-hidden={!active}
                          className="grid transition-all duration-300"
                          style={{ gridTemplateRows: active ? "1fr" : "0fr", opacity: active ? 1 : 0 }}
                        >
                          <div className="overflow-hidden">
                            <p className="px-1 pb-4 pr-6 text-sm leading-relaxed" style={{ color: THEME.gray }}>
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT — FAQ */}
            <div
              className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs sm:p-5"
              onMouseLeave={() => setHoverFAQ(null)}
            >
              <div className="flex items-center gap-2.5 px-3 pt-1 pb-3">
                <div className="w-1 h-6 rounded-full" style={{ background: THEME.teal }} />
                <h3 className="text-lg font-bold" style={{ color: THEME.navy }}>Frequently Asked Questions</h3>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full ml-1"
                  style={{ background: "rgba(38,174,144,0.1)", color: THEME.teal }}
                >
                  {FAQS.length} FAQs
                </span>
              </div>

              <div className="px-1">
                {FAQS.map((item) => {
                  const active = expandedFAQ === item.id;
                  const hovered = hoverFAQ === item.id;
                  const FaqIcon = FAQ_ICONS[item.icon];
                  return (
                    <div key={item.id} className="border-b border-slate-100 last:border-0">
                      <button
                        type="button"
                        aria-expanded={active}
                        onClick={() => setExpandedFAQ(active ? null : item.id)}
                        onMouseEnter={() => setHoverFAQ(item.id)}
                        className="w-full flex items-center gap-3 py-3.5 text-left cursor-pointer"
                      >
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 transition-all duration-300"
                          style={{ background: active ? THEME.teal : "rgba(38,174,144,0.08)", color: active ? "#fff" : THEME.teal }}
                        >
                          {item.id}
                        </span>
                        <span
                          className="hidden sm:flex w-7 h-7 rounded-lg items-center justify-center shrink-0 transition-colors duration-300"
                          style={{ background: "#f1f5f9", color: "#64748b" }}
                        >
                          <FaqIcon size={15} strokeWidth={2} />
                        </span>
                        <h4
                          className="flex-1 min-w-0 font-semibold text-[14px] sm:text-[15px] leading-snug text-slate-800 transition-opacity duration-200"
                          style={{ opacity: active ? 1 : hovered ? 0.75 : 1 }}
                        >
                          {item.q}
                        </h4>
                        <span
                          className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                          style={{ background: active || hovered ? THEME.teal : "#f1f5f9" }}
                        >
                          {active
                            ? <Minus size={13} color="#fff" />
                            : <Plus size={13} style={{ color: hovered ? "#fff" : "#94a3b8" }} />}
                        </span>
                      </button>

                      <div
                        aria-hidden={!active}
                        className="grid transition-all duration-300"
                        style={{ gridTemplateRows: active ? "1fr" : "0fr", opacity: active ? 1 : 0 }}
                      >
                        <div className="overflow-hidden">
                          <p className="pl-10 pr-4 pb-4 pt-0 text-sm leading-relaxed border-t" style={{ borderColor: "rgba(38,174,144,0.16)", color: THEME.gray }}>
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-center gap-4 px-3 pt-4 pb-1 border-t border-slate-100">
                <p className="text-xs" style={{ color: THEME.gray }}>
                  Still Have Questions?
                </p>
                <Link
                  to="/faqs"
                  className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95 cursor-pointer"
                  style={{ background: THEME.yellow, color: THEME.navy }}
                >
                  View All FAQs →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
