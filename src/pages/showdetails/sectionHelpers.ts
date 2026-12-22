import {
  BadgeCheck,
  Banknote,
  Building2,
  Clock,
  CreditCard,
  FileText,
  Home,
  Lightbulb,
  ListChecks,
  Lock,
  Percent,
  PiggyBank,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { BulletItem } from "./sectionTypes";

const DETAIL_ICONS: readonly LucideIcon[] = [
  ShieldCheck,
  Wallet,
  Percent,
  Clock,
  Users,
  FileText,
  BadgeCheck,
  TrendingUp,
  Building2,
  Lightbulb,
  Target,
  Home,
  CreditCard,
  PiggyBank,
  Scale,
  Banknote,
  ListChecks,
  Lock,
  Sparkles,
];

export const detailIcon = (index: number): LucideIcon => DETAIL_ICONS[index % DETAIL_ICONS.length];

export const isTuple = (item: BulletItem): item is readonly [string, string] => typeof item !== "string";

export const longestLabel = (labels: readonly string[]): number =>
  labels.reduce((max, label) => Math.max(max, label.trim().length), 0);

export const SHORT_LABEL = 34;
export const SHORT_ITEM = 80;
export const SHORT_SERVICE = 42;
