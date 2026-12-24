export interface DocItem {
  name: string;
  note?: string;
}

export interface DocSection {
  id: string;
  title: string;
  docs: DocItem[];
}

export interface DocumentPageContent {
  loanName: string;
  breadcrumb?: string;
  bannerBg: string;
  sections: DocSection[];
}
