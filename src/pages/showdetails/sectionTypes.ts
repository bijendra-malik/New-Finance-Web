import type { ReactNode } from "react";

/** A readonly pair of related text values, such as a title and description. */
export type TextPair = readonly [string, string];
export type TextPairList = readonly TextPair[];
export type CardItem = readonly [string, string, string?];
export type CardList = readonly CardItem[];

export type BulletItem = string | TextPair;

export type SectionBlock =
  | { p: string }
  | { link: { before: string; label: string; to: string; after?: string } }
  | { bullets: readonly BulletItem[]; row?: boolean; columns?: 2 | 3 | 4 }
  | { cards: CardList; row?: boolean }
  | { checklistGroups: readonly { title: string; items: readonly string[]; note?: string }[] }
  | { serviceCards: readonly string[] }
  | { steps: TextPairList; row?: boolean }
  | { toolCards: readonly { title: string; description: string; to: string; icon: "eligibility" | "emi" }[] }
  | { table: { headers: readonly string[]; rows: readonly (readonly string[])[] } }
  | { formula: { label: string; expr: string; vars?: TextPairList } }
  | { statCards: { title: string; items: readonly { label: string; value: string }[]; note?: string } }
  | { docCallout: { text: string; covers: string; to: string; label: string } }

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
};

export type LinkBlock = Extract<SectionBlock, { link: unknown }>["link"];
