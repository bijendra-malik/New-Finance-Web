import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  Briefcase,
  Building2,
  Car,
  CreditCard,
  FileText,
  Gem,
  GraduationCap,
  House,
  Layers,
  RefreshCw,
  SlidersHorizontal,
  Store,
  TrendingUp,
  User,
} from "lucide-react";
import { T } from "./emiCalculatorData";

const icons: Record<string, LucideIcon> = {
  personal: User,
  business: Briefcase,
  home: House,
  lap: Building2,
  balance: ArrowLeftRight,
  project: Layers,
  vehicle: Car,
  education: GraduationCap,
  credit: CreditCard,
  commercial: Store,
  working: RefreshCw,
  lrd: FileText,
  shares: TrendingUp,
  gold: Gem,
  custom: SlidersHorizontal,
};

export const Icon = ({ id }: { id: string }) => {
  const Glyph = icons[id] ?? SlidersHorizontal;
  return <Glyph size={20} strokeWidth={1.6} color={T.navy} aria-hidden="true" />;
};
