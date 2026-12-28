import { CalendarClock, CreditCard, Gauge, TrendingUp, type LucideIcon } from "lucide-react";

export interface ScoreFactor {
  index: string;
  icon: LucideIcon;
  title: string;
  copy: string;
  accent: string;
}

export interface ScoreFaq {
  question: string;
  answer: string;
}

export const SCORE_FACTORS: readonly ScoreFactor[] = [
  {
    index: "01",
    icon: CalendarClock,
    title: "Payment history",
    copy: "On-time EMI and credit-card payments carry the most weight.",
    accent: "High impact",
  },
  {
    index: "02",
    icon: Gauge,
    title: "Credit utilisation",
    copy: "Using a smaller share of your available limit signals lower risk.",
    accent: "Key signal",
  },
  {
    index: "03",
    icon: TrendingUp,
    title: "Credit age",
    copy: "A longer record of well-managed credit helps your score.",
    accent: "Builds trust",
  },
  {
    index: "04",
    icon: CreditCard,
    title: "New credit",
    copy: "Several recent applications can make lenders more cautious.",
    accent: "Watch enquiries",
  },
];

export const SCORE_FAQS: readonly ScoreFaq[] = [
  {
    question: "Does this page check my credit report?",
    answer:
      "You can choose a credit report from TransUnion CIBIL (₹99) or CRIF High Mark (₹49) on this page and see the result here. Checking your own score is a soft enquiry and does not affect it.",
  },
  {
    question: "What is considered a good credit score?",
    answer:
      "As a general guide, 750 and above is excellent, 650–749 is good and 550–649 is average. Lender cut-offs vary by loan product and by the rest of your profile.",
  },
  {
    question: "Where can I find my credit score?",
    answer:
      "Your bank or credit-card app often shows it, or you can find it in a credit-bureau report. Use the latest three-digit score you have.",
  },
  {
    question: "Can I apply with a lower score?",
    answer:
      "It may still be possible, though the options can be narrower. A co-applicant, a secured product, or additional documents can sometimes help.",
  },
];
