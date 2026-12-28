import { Clock, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";

export interface ScorePointer {
  title: string;
  copy: string;
  action: string;
}

export interface QuickPointer {
  icon: LucideIcon;
  title: string;
  copy: string;
}

export const SCORE_POINTERS: ScorePointer[] = [
  {
    title: "Pay every EMI and card bill on time",
    copy:
      "Payment history carries the most weight in every credit score model. A single 30-day late payment can pull the score down and stay on your report for years.",
    action:
      "Set an auto-debit or a reminder for each due date, and pay at least the minimum on every card even in a tight month.",
  },
  {
    title: "Keep credit utilisation below 30%",
    copy:
      "Using most of your available limit looks risky to lenders, even when you pay on time. The share of limit you use matters as much as the repayment itself.",
    action:
      "Pay card balances in full before the statement date, spread spending across cards, or ask for a limit increase without spending more.",
  },
  {
    title: "Clear overdue amounts before applying again",
    copy:
      "Unpaid dues, bounced EMIs and written-off accounts are the fastest way to be declined. Lenders see the outstanding status, not just the amount.",
    action:
      "Pay the overdue amount in full and ask the lender for a no-dues or closure letter once the account is squared off.",
  },
  {
    title: "Avoid settling a loan where you can",
    copy:
      "A loan marked “settled” or “written off” stays on your report as a negative remark, even after you have paid the agreed amount.",
    action:
      "If you cannot pay in full, negotiate a repayment plan and get the lender to report the account as “closed” rather than “settled”.",
  },
  {
    title: "Do not open several new accounts at once",
    copy:
      "Every loan or card application usually triggers a hard enquiry. Many enquiries in a short window signal that you are short of credit.",
    action:
      "Apply only where you actually need credit, and space applications at least three to six months apart.",
  },
  {
    title: "Keep your oldest credit line open",
    copy:
      "The length of your credit history helps your score, so closing an old card can shorten it and raise your utilisation at the same time.",
    action:
      "Keep long-held cards active with a small recurring spend and an auto-pay mandate instead of closing them.",
  },
  {
    title: "Check your credit report for errors",
    copy:
      "Reports often carry duplicate accounts, closed loans still shown as open, or late payments recorded against the wrong person.",
    action:
      "Download your report from each bureau, list the incorrect entries, and raise a dispute with the bureau and the lender with supporting proof.",
  },
  {
    title: "Use a secured card or a small loan to rebuild",
    copy:
      "A thin file with no credit history can score poorly even with a healthy income. A small, well-repaid credit line proves you can handle debt.",
    action:
      "Start with a fixed-deposit-backed card, keep usage low, and repay in full for at least six months.",
  },
  {
    title: "Be consistent for at least six months",
    copy:
      "Scores move on recent behaviour. One clean month rarely changes a band, but a sustained record of on-time payments does.",
    action:
      "Track the score monthly, keep every account current, and reapply only once the report is clean for a few billing cycles.",
  },
];

export const QUICK_POINTERS: QuickPointer[] = [
  {
    icon: TrendingUp,
    title: "Payment history",
    copy: "The largest single factor — keep it spotless.",
  },
  {
    icon: ShieldCheck,
    title: "Low utilisation",
    copy: "Stay under 30% of your available limit.",
  },
  {
    icon: Clock,
    title: "Give it time",
    copy: "Allow 3–6 clean months before reapplying.",
  },
];
