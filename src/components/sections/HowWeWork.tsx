import { Fragment, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  MessageCircleQuestion,
  Settings,
} from "lucide-react";
import { THEME } from "../../constants/theme";
import { FAQ_GROUPS } from "../../constants/faqs";
import applyOnlineImg from "../../assets/How-We-Work/applyOnline.webp";
import getVerifiedImg from "../../assets/How-We-Work/getVerified.webp";
import fundsDisbursementImg from "../../assets/How-We-Work/fundsDisbursement.webp";
import "./HowWeWork.css";

const STEPS = [
  {
    title: "Verify & Soft Check",
    desc: "We Verify Your PAN & Aadhaar And Run A Soft CIBIL Check. Your Credit Score Is Not Affected.",
    image: getVerifiedImg,
  },
  {
    title: "Apply Online",
    desc: "You Fill In Your Loan Application Online. It Takes Under 2 Minutes — No Paperwork, No Branch Visit.",
    image: applyOnlineImg,
  },
  {
    title: "Review & Send",
    desc: "Our System Reviews Your Application And Finds Lenders With The Highest Approval Chance. We Send It To Banks & NBFCs.",
    image: fundsDisbursementImg,
  },
];

const STEP_INTERVAL_MS = 2000;
const FAQS = FAQ_GROUPS.map((group) => ({
  id: group.id,
  q: group.items[0].q,
  a: group.items[0].a,
}));

const CARD_SHELL =
  "flex flex-col rounded-[24px] bg-white p-4 shadow-[0_28px_60px_-40px_rgba(6,106,156,0.5)] sm:p-5";

const CardHeader = ({
  icon,
  title,
  action,
}: {
  icon: ReactNode;
  title: string;
  action?: ReactNode;
}) => (
  <div className="flex items-center gap-2.5 pb-3">
    <span className="grid shrink-0 place-items-center" style={{ color: THEME.teal }}>
      {icon}
    </span>
    <h3
      className="min-w-0 flex-1 text-[17px] font-extrabold tracking-tight sm:text-lg"
      style={{ color: THEME.navy }}
    >
      {title}
    </h3>
    {action}
  </div>
);

const HowWeWork = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(FAQS[0].id);
  const [activeStep, setActiveStep] = useState(0);
  const [processHovered, setProcessHovered] = useState(false);

  useEffect(() => {
    if (processHovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveStep((step) => (step + 1) % STEPS.length);
    }, STEP_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [processHovered]);

  return (
    <section
      className="section-shell relative w-full overflow-hidden border-y border-slate-200/60 bg-(--section-bg)"
      style={{ paddingBlock: "clamp(1.25rem, 2vw, 2rem)" }}
    >
      <div className="section-inner">
        {/* Heading */}
        <div className="mb-5 text-center md:mb-6">
          <span aria-hidden="true" className="mx-auto mb-2 flex w-fit items-center gap-1.5">
            <span className="h-0.75 w-10 rounded-full bg-(--brand-teal)" />
            <span className="h-0.75 w-10 rounded-full bg-(--brand-yellow)" />
          </span>
          <h2
            id="how-we-work-title"
            className="text-2xl font-extrabold tracking-tight md:text-[32px]"
            style={{ color: THEME.navy }}
          >
            How We Work?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[13px]" style={{ color: THEME.gray }}>
            Three simple steps to get your loan approved — fast, secure, and fully online.
          </p>
        </div>

        {/* Two panels with 3 dots between them — horizontal when stacked, vertical side by side */}
        <div className="flex flex-col lg:flex-row lg:items-stretch">
          {/* LEFT — Process steps */}
          <div
            className={`${CARD_SHELL} min-w-0 flex-1`}
            onPointerEnter={() => setProcessHovered(true)}
            onPointerLeave={() => setProcessHovered(false)}
          >
            <CardHeader
              icon={<Settings size={22} strokeWidth={2.2} />}
              title="Our Process"
              action={
                <span
                  className="shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold"
                  style={{ background: "var(--brand-teal-14)", color: THEME.teal }}
                >
                  3 Steps
                </span>
              }
            />

            <div className="relative flex flex-col lg:flex-1">
              {STEPS.map((step, index) => {
                const isActive = activeStep === index;

                return (
                  <Fragment key={step.title}>
                    <div className="flex min-w-0 items-center gap-3 lg:flex-1">
                      <span
                        className={`hww-step-img relative z-(--z-raised) block shrink-0 overflow-hidden transition-all duration-500 ${isActive
                          ? "scale-[1.04] grayscale-0"
                          : "grayscale"
                          }`}
                      >
                        <img
                          src={step.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <div className="min-w-0">
                        <h4
                          className={`text-[15px] font-bold leading-tight transition-all duration-500 ${isActive ? "opacity-100" : "opacity-55"}`}
                          style={{ color: isActive ? THEME.teal : THEME.navy }}
                        >
                          {step.title}
                        </h4>
                        <p
                          className={`mt-0.5 text-[12.5px] leading-[1.45] transition-all duration-500 ${isActive ? "opacity-100" : "opacity-55"
                            }`}
                          style={{ color: isActive ? THEME.navy : THEME.gray }}
                        >
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {index < STEPS.length - 1 && (
                      <div aria-hidden="true" className="relative h-6 w-full">
                        <div className="hww-step-track absolute w-0.5 -translate-x-1/2">
                          <span
                            className="absolute inset-0 rounded-full transition-colors duration-500"
                            style={{
                              background: isActive
                                ? "var(--brand-teal)"
                                : "rgba(38, 174, 144, 0.22)",
                            }}
                          />
                          <span
                            className={`hww-flow absolute left-1/2 top-0 flex w-4 -translate-x-1/2 flex-col items-center ${isActive ? "hww-flow-run" : ""
                              }`}
                          >
                            <span
                              className="h-4 w-0.5 rounded-full"
                              style={{
                                background: "linear-gradient(to bottom, transparent, var(--brand-teal))",
                              }}
                            />
                            <ChevronDown
                              size={18}
                              strokeWidth={3.4}
                              style={{
                                color: THEME.teal,
                                marginTop: -4,
                                filter: "drop-shadow(0 0 4px rgba(38, 174, 144, 0.85))",
                              }}
                            />
                          </span>
                        </div>
                      </div>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>

          {/* Three dots separator */}
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center justify-center gap-1.5 py-2 lg:flex-col lg:px-3 lg:py-0"
          >
            {[
              { color: "var(--brand-teal)", glow: "rgba(38, 174, 144, 0.55)" },
              { color: "var(--brand-yellow)", glow: "rgba(242, 242, 49, 0.55)" },
              { color: THEME.navy, glow: "rgba(6, 106, 156, 0.55)" },
            ].map((dot) => (
              <span
                key={dot.color}
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background: dot.color,
                  boxShadow: `0 0 6px ${dot.glow}`,
                }}
              />
            ))}
          </span>

          {/* RIGHT — FAQ */}
          <div className={`${CARD_SHELL} min-w-0 flex-1`}>
            <CardHeader
              icon={<MessageCircleQuestion size={22} strokeWidth={2.2} />}
              title="Frequently Asked Questions"
              action={
                <Link
                  to="/faqs"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(38,174,144,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_22px_-8px_rgba(38,174,144,1)] active:scale-95"
                  style={{ background: "linear-gradient(135deg, var(--brand-teal), var(--brand-teal-deep))" }}
                >
                  All FAQs <ArrowRight size={14} strokeWidth={2.8} />
                </Link>
              }
            />

            <div className="space-y-1.5">
              {FAQS.map((item, index) => {
                const isOpen = expandedFAQ === item.id;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-shadow duration-200 hover:shadow-[0_12px_28px_-22px_rgba(6,106,156,0.45)]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setExpandedFAQ(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center gap-2.5 px-2.5 py-2.5 text-left sm:px-3"
                    >
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-extrabold transition-colors duration-300"
                        style={{
                          background: isOpen ? THEME.teal : "var(--brand-teal-14)",
                          color: isOpen ? "#fff" : THEME.teal,
                        }}
                      >
                        {index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <h4
                          className="text-[13.5px] font-bold leading-snug sm:text-[14px]"
                          style={{ color: THEME.navy }}
                        >
                          {item.q}
                        </h4>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        size={17}
                        strokeWidth={2.4}
                        className={`shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      className="grid transition-all duration-300"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                        visibility: isOpen ? "visible" : "hidden",
                      }}
                    >
                      <div className="overflow-hidden">
                        <p
                          className="mx-2.5 mb-2.5 rounded-xl px-3.5 py-2.5 text-[12.5px] leading-normal text-slate-600"
                          style={{ background: "var(--brand-teal-14)" }}
                        >
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
