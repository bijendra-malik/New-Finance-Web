import type { DocSection } from "../DocPageLayout";

export interface DocumentPageContent {
  loanName: string;
  breadcrumb: string;
  bannerBg: string;
  sections: DocSection[];
}
