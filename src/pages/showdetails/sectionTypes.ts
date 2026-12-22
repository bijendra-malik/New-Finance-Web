import type { ReactNode } from "react";

export type BulletItem = string | readonly [string, string];

export type SectionBlock =
  | { p: string }
  | { link: { before: string; label: string; to: string; after?: string } }
  | { bullets: readonly BulletItem[]; row?: boolean }
  | { cards: readonly (readonly [string, string, string?])[]; row?: boolean }
  | { checklistGroups: readonly { title: string; items: readonly string[]; note?: string }[] }
  | { serviceCards: readonly string[] }
  | { steps: readonly (readonly [string, string])[]; row?: boolean }
  | { toolCards: readonly { title: string; description: string; to: string; icon: "eligibility" | "emi" }[] }
  | { table: { headers: readonly string[]; rows: readonly (readonly string[])[] } }
  | { formula: { label: string; expr: string; vars?: readonly (readonly [string, string])[] } }
  | { statCards: { title: string; items: readonly { label: string; value: string }[]; note?: string } }
  | { docCallout: { text: string; covers: string; to: string; label: string } }
  | { cta: { label: string; note?: string } };

export type SectionDefinition = {
  id: string;
  heading: string;
  blocks: readonly SectionBlock[];
  parent?: string;
  row?: string;
  eligibilityTo?: string;
  applyOnline?: boolean;
  toolCardsWide?: boolean;
};

export type DetailSection = {
  id: string;
  heading: string;
  content: ReactNode;
  isApply?: boolean;
};

export type LinkBlock = Extract<SectionBlock, { link: unknown }>["link"];
