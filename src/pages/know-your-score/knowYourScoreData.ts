import { CalendarClock, CreditCard, Gauge, TrendingUp, type LucideIcon } from "lucide-react";

interface ScoreFactor {
  index: string;
  icon: LucideIcon;
  title: string;
  copy: string;
  accent: string;
}

interface ScoreFaq {
  question: string;
  answer: string;
}

export const SCORE_FACTORS: readonly ScoreFactor[] = [
  {
    index: "01",
    icon: CalendarClock,
    title: "Payment History",
    copy: "Lenders check whether EMIs and credit card bills are paid on time. Late payments, defaults, and settled or written-off accounts can reduce your score.",
    accent: "Highest impact",
  },
  {
    index: "02",
    icon: Gauge,
    title: "Credit Utilisation",
    copy: "This is the share of your credit card limit that you use. A high balance near the limit can signal risk. Keep usage low and pay the bill in full when you can.",
    accent: "Keep it low",
  },
  {
    index: "03",
    icon: TrendingUp,
    title: "Credit Age",
    copy: "A longer credit history gives lenders more repayment data. Older accounts can help your score, so avoid closing them without a reason.",
    accent: "Longer helps",
  },
  {
    index: "04",
    icon: CreditCard,
    title: "New Credit & Enquiries",
    copy: "Each loan or credit card application can add a hard enquiry to your report. Many applications in a short time can make lenders cautious.",
    accent: "Apply less often",
  },
];

export const SCORE_FAQS: readonly ScoreFaq[] = [
  {
    question: "Where does this report come from?",
    answer:
      "This page shows the report returned by the credit bureau for your order. The score, accounts, enquiries and personal details come from that bureau's response. TransUnion CIBIL and CRIF High Mark can show different scores because each bureau has its own data.",
  },
  {
    question: "How do I read my credit score?",
    answer:
      "The score is a three-digit number from 300 to 900. A higher score usually means lenders see lower risk. The report also shows a score band and the factors that affected your score.",
  },
  {
    question: "What do open and closed accounts mean?",
    answer:
      "Open Accounts are credit facilities still active on your report. Closed Accounts are facilities the lender marked as closed. Open a row to see balances, EMI, overdue amount, dates and payment history.",
  },
  {
    question: "Why do I see lenders I do not recognise?",
    answer:
      "Banks and NBFCs can report an account or check your report when you apply for credit. If an entry looks wrong, contact the lender and raise a dispute with the bureau.",
  },
  {
    question: "Does viewing my report affect my score?",
    answer:
      "No. Checking your own credit report is a soft enquiry and does not change your score. When you apply for a loan or credit card, the lender's check is recorded as an enquiry on your report.",
  },
  {
    question: "What should I do if I find an error?",
    answer:
      "Contact the lender first and ask them to correct the record they reported. You can also raise a dispute with the credit bureau. Keep your report reference, PAN and date of birth ready.",
  },
];
