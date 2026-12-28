import PageBanner from "../../components/common/PageBanner";
import CreditReportModal from "../../components/creditReport/CreditReportModal";
import useCreditReportPopup from "../../components/creditReport/useCreditReportPopup";
import useSEO from "../../hooks/useSEO";
import ImproveScoreAside from "./ImproveScoreAside";
import ImproveScoreCta from "./ImproveScoreCta";
import ImproveScoreSteps from "./ImproveScoreSteps";

/** How to Improve Your Credit Score page: composes the intro rail, steps and CTA. */
const ImproveCreditScorePage = () => {
  const {
    open: reportOpen,
    openPopup: openReport,
    closePopup: closeReport,
    chooseBureau,
  } = useCreditReportPopup();

  useSEO({
    title: "How to Improve Your Credit Score",
    description:
      "Practical steps that actually improve your credit score — payment history, credit utilisation, clearing dues, fixing report errors and rebuilding with secured credit.",
    path: "/how-to-improve-credit-score",
  });

  return (
    <>
      <PageBanner
        breadcrumb="Improve Your Credit Score"
        title="How to improve your"
        highlight="credit score"
        tagline="Small, consistent habits — not shortcuts."
      />

      <main className="bg-white">
        <section className="px-6 py-10 md:px-8 md:py-12">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,310px)_minmax(0,1fr)] lg:items-start lg:gap-10">
            <ImproveScoreAside />
            <ImproveScoreSteps />
          </div>

          <ImproveScoreCta onCheckScore={openReport} />
        </section>
      </main>

      <CreditReportModal
        open={reportOpen}
        onClose={closeReport}
        onChoose={chooseBureau}
      />
    </>
  );
};

export default ImproveCreditScorePage;
