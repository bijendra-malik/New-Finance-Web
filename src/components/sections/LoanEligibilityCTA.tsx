// Check Your Loan Eligibility — home page call-to-action section
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Clock, FileText, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { THEME } from "../../constants/theme";
import { DEFAULT_ELIGIBILITY_PATH, eligibilityPathForLoanKey } from "../../pages/eligibility/routes";
import eligibilityImage from "../../assets/LoanEligibility.webp";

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

const LoanEligibilityCTA = () => {
  const navigate = useNavigate();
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

  // Move keyboard focus to one option of the open list.
  const focusOption = (index: number) => {
    const clamped = Math.max(0, Math.min(index, ELIGIBILITY_PRODUCTS.length - 1));
    optionRefs.current[clamped]?.focus();
  };

  // When the list opens, put focus on the chosen product so Up/Down and Enter work at once.
  useEffect(() => {
    if (!isProductMenuOpen) return;
    const index = ELIGIBILITY_PRODUCTS.findIndex(([key]) => key === selectedProductKey);
    focusOption(index < 0 ? 0 : index);
  }, [isProductMenuOpen, selectedProductKey]);

  const handleSelectProduct = (productKey: string) => {
    setSelectedProductKey(productKey);
    closeProductMenu();
  };

  // Step 2 — go to the eligibility page of the chosen product.
  const handleProceed = () => {
    navigate(eligibilityPathForLoanKey(selectedProductKey) ?? DEFAULT_ELIGIBILITY_PATH);
  };

  return (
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
        {/* Left — heading, highlights and trust points */}
        <div className="relative text-center lg:text-left">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 hidden h-64 w-64 rounded-full blur-3xl lg:block"
            style={{ background: "rgba(38, 174, 144, 0.28)" }}
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              <Sparkles size={14} strokeWidth={2.25} aria-hidden="true" style={{ color: THEME.yellow }} />
              Free Eligibility Check
            </span>

            <h3 className="mt-5 text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-white">
              Check Your{" "}
              <span style={{ color: THEME.yellow }}>Loan Eligibility</span>
            </h3>

            <span aria-hidden="true" className="mx-auto lg:mx-0 mt-6 flex w-fit items-center gap-1.5">
              <span className="block h-1 w-14 rounded-full" style={{ background: THEME.yellow }} />
              <span className="block h-1 w-12 rounded-full bg-(--brand-teal)" />
              <span className="block h-1 w-10 rounded-full bg-white" />
            </span>

            <p className="text-sm md:text-base leading-relaxed text-white/85 mt-6 max-w-xl mx-auto lg:mx-0">
              Choose your loan product and share a few basic details. Check how much you may be
              eligible for in minutes — free, with no documents needed.
            </p>

            {/* Three compact trust points — always in one row */}
            <ul className="mt-7 grid grid-cols-3 gap-1.5 sm:gap-2.5">
              {[
                [Clock, "2 Minutes", "Quick estimate"],
                [FileText, "No Papers", "To start"],
                [ShieldCheck, "Safe Check", "No score impact"],
              ].map(([Icon, label, note]) => {
                const IconComponent = Icon as typeof Clock;
                return (
                  <li
                    key={label as string}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-1.5 py-2.5 text-center backdrop-blur-sm sm:flex-row sm:justify-start sm:gap-2.5 sm:px-3 sm:text-left"
                  >
                    <span
                      aria-hidden="true"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg"
                      style={{ background: "rgba(38, 174, 144, 0.25)", color: "white" }}
                    >
                      <IconComponent size={16} strokeWidth={2.25} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold leading-tight text-white">
                        {label as string}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-tight text-white/70">
                        {note as string}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right — white call-to-action card */}
        <div className="relative z-10">
          <div className="relative rounded-[28px] bg-white p-5 shadow-[0_34px_80px_-34px_rgba(6,23,48,0.75)] sm:p-6">
            {/* Top accent line — clipped by a layer with the card's full shape,
                so the ends follow the 28px top corners exactly */}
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
                ["Instant Estimate", "Answer A Few Questions And See How Much You May Borrow."],
                ["Free, No Documents", "No Papers Or Branch Visit Needed To Check Your Eligibility."],
                ["Soft Check Only", "Checking Your Loan Eligibility Does Not Affect Your Credit Score."],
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
  );
};

export default LoanEligibilityCTA;
