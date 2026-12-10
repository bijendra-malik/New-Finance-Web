import { Link } from "react-router-dom";
import { ArrowUpRight, BadgeCheck, Calculator, Home, PhoneCall } from "lucide-react";
import notFoundArt from "../assets/notFound.svg";
import useSEO from "../hooks/useSEO";

const QUICK_LINKS = [
  { to: "/", label: "Home Page", icon: Home, primary: true },
  { to: "/emi-calculator", label: "EMI Calculator", icon: Calculator, primary: false },
  { to: "/eligibility-calculator", label: "Eligibility", icon: BadgeCheck, primary: false },
  { to: "/contact", label: "Contact Us", icon: PhoneCall, primary: false },
];

const NotFoundPage = () => {
  useSEO({
    title: "Page Not Found",
    description: "The page you are looking for does not exist. Explore Indexia Finance loan products, calculators and contact options instead.",
    path: "/404",
  });

  return (
    <div className="mt-(--header-h) bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-12 text-center">
        <img
          src={notFoundArt}
          alt="404 — page not found"
          className="mx-auto h-auto w-full max-w-md"
        />

        <p className="mt-6 text-sm leading-relaxed text-gray-500">
          Sorry, we couldn't find that page. It may have been moved, or the link may be out of date. Try one of these instead:
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {QUICK_LINKS.map(({ to, label, icon: Icon, primary }) => (
            <Link
              key={to}
              to={to}
              className={
                primary
                  ? "inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--brand-teal)_0%,var(--brand-navy)_100%)] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[rgba(6,106,156,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2"
                  : "inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-(--brand-teal) hover:text-(--brand-navy) hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2"
              }
            >
              <Icon size={16} strokeWidth={2.2} className={primary ? "text-white" : "text-(--brand-teal-deep)"} />
              {label}
              <ArrowUpRight
                size={14}
                className={primary ? "text-white/80" : "text-slate-300 transition-colors group-hover:text-(--brand-teal)"}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
