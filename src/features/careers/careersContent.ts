import { BookOpen, Scale, Target, TrendingUp, type LucideIcon } from "lucide-react";

export interface CareerValue {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface HiringStep {
  step: string;
  title: string;
  desc: string;
}

export const CAREER_VALUES: CareerValue[] = [
  {
    icon: Target,
    title: "Own the outcome",
    desc: "Small teams, short chains of approval. If you find the problem, you get to fix it.",
  },
  {
    icon: Scale,
    title: "Fair by default",
    desc: "Transparent pricing and honest advice to customers — the same standard we hold each other to.",
  },
  {
    icon: BookOpen,
    title: "Learn in the open",
    desc: "Credit, compliance and engineering sit close together, so what you build meets what the business needs.",
  },
  {
    icon: TrendingUp,
    title: "Grow with the group",
    desc: "Indexia Group's businesses span financial services across India — careers move across them.",
  },
];

export const HIRING_STEPS: HiringStep[] = [
  { step: "01", title: "Apply", desc: "Send your CV with the role in the subject line. Every application is read by a person." },
  { step: "02", title: "Conversation", desc: "A 30-minute call about your experience, what you want next and how the role fits." },
  { step: "03", title: "Meet the team", desc: "One or two focused interviews with the people you would work with, plus a practical discussion." },
  { step: "04", title: "Offer", desc: "We come back with a clear offer and a start date, usually within two weeks of the first call." },
];
