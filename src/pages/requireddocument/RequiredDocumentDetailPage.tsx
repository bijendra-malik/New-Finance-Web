import { useParams } from "react-router-dom";
import DocPageLayout from "./DocPageLayout";
import { DOCUMENT_PAGES, DOCUMENT_PAGE_OPTIONS } from "./documentPages";
import NotFoundPage from "../NotFoundPage";

const RequiredDocumentDetailPage = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const page = DOCUMENT_PAGES[slug];

  if (!page) return <NotFoundPage />;

  return (
    <DocPageLayout
      loanName={page.loanName}
      breadcrumb={page.breadcrumb ?? `${page.loanName} / Required Documents`}
      bannerBg={page.bannerBg}
      sections={page.sections}
      currentSlug={slug}
      productOptions={DOCUMENT_PAGE_OPTIONS}
    />
  );
};

export default RequiredDocumentDetailPage;
