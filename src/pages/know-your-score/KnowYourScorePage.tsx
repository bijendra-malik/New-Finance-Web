import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import CreditReportModal from "../../components/creditReport/CreditReportModal";
import CreditReportResult from "../../components/creditReport/CreditReportResult";
import { readCreditReportResult, saveCreditReportResult } from "../../components/creditReport/creditReportStore";
import type { CreditBureauId } from "../../constants/creditBureaus";
import useSEO from "../../hooks/useSEO";
import BureauOptionsSection from "./BureauOptionsSection";
import ScoreCtaSection from "./ScoreCtaSection";
import ScoreFactorsSection from "./ScoreFactorsSection";
import ScoreFaqSection from "./ScoreFaqSection";

/** Know Your Score page: composes the report flow and supporting sections. */
const KnowYourScorePage = () => {
  useSEO({
    title: "Know Your Credit Score — TransUnion CIBIL & CRIF Report",
    description:
      "Compare RBI-licensed credit bureaus and choose TransUnion CIBIL (₹99) or CRIF High Mark (₹49) to view your credit score and report via a soft enquiry.",
    path: "/know-your-score",
  });

  const [report, setReport] = useState(() => readCreditReportResult());
  const [reportOpen, setReportOpen] = useState(false);

  const openReport = () => setReportOpen(true);
  const closeReport = () => setReportOpen(false);

  const handleChooseBureau = (bureauId: CreditBureauId) => {
    setReport(saveCreditReportResult(bureauId));
    setReportOpen(false);
    requestAnimationFrame(() => {
      const target = document.getElementById("credit-report-result");
      if (!target) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  };

  return (
    <>
      <PageBanner
        breadcrumb="Know Your Score"
        title="Know Your"
        highlight="Credit Score"
        tagline="A clear check. A clear next step."
      />

      {report && (
        <CreditReportResult result={report} onChooseAnother={openReport} />
      )}

      <main>
        <BureauOptionsSection
          selectedBureauId={report?.bureauId}
          onCompare={openReport}
          onChoose={handleChooseBureau}
        />
        <ScoreFactorsSection />
        <ScoreFaqSection onChooseBureau={openReport} />
        <ScoreCtaSection onCheckReport={openReport} />
      </main>

      <CreditReportModal
        open={reportOpen}
        onClose={closeReport}
        onChoose={handleChooseBureau}
      />
    </>
  );
};

export default KnowYourScorePage;
