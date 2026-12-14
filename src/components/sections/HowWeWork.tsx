// How We Work + FAQ — home page section
import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, FileText, BadgeCheck, CreditCard, Files, BarChart3, Wallet, FilePenLine } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { THEME } from "../../constants/theme";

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

const HowWeWork = () => {
  const [expandedStep, setExpandedStep] = useState<number | null>(1);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(1);
  const [hoverStep, setHoverStep] = useState<number | null>(null);
  const [hoverFAQ, setHoverFAQ] = useState<number | null>(null);

  return (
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
  );
};

export default HowWeWork;
