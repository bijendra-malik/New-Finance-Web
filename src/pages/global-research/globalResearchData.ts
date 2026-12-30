import {
  ArrowLeftRight,
  BarChart3,
  Globe,
  Landmark,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface ResearchPublication {
  label: string;
  icon: LucideIcon;
}

export const RESEARCH_PUBLICATIONS: ResearchPublication[] = [
  { label: "Economic Research", icon: BarChart3 },
  { label: "Global Thematic Research", icon: Globe },
  { label: "Global Macro Strategy", icon: TrendingUp },
  { label: "FX", icon: ArrowLeftRight },
  { label: "Rates · Credit · Commodities", icon: Landmark },
];
