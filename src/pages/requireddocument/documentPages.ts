import type { DocumentPageContent } from "./documents/types";
import { ASSET_AND_SPECIAL_PAGES } from "./documents/assetAndSpecial";
import { BUSINESS_AND_PROJECT_PAGES } from "./documents/businessAndProject";
import { HOME_AND_PROPERTY_PAGES } from "./documents/homeAndProperty";
import { PERSONAL_AND_CARD_PAGES } from "./documents/personalAndCard";

export const DOCUMENT_PAGES: Record<string, DocumentPageContent> = {
  ...PERSONAL_AND_CARD_PAGES,
  ...HOME_AND_PROPERTY_PAGES,
  ...BUSINESS_AND_PROJECT_PAGES,
  ...ASSET_AND_SPECIAL_PAGES,
};

export const DOCUMENT_PAGE_OPTIONS = Object.entries(DOCUMENT_PAGES)
  .map(([slug, page]) => ({ slug, label: page.loanName }))
  .sort((a, b) => a.label.localeCompare(b.label));
