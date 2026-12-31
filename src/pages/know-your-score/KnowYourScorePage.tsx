import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import HeroShell, { HERO_HEADING } from "../../components/common/hero/HeroShell";
import HeroBreadcrumb from "../../components/common/hero/HeroBreadcrumb";
import CreditReportResult from "../../components/creditReport/CreditReportResult";
import {
  mergeOrderStatus,
  toCreditReportResult,
  type CreditReportOrder,
  type CreditReportResult as CreditReportResultData,
} from "../../components/creditReport/creditReportStore";
import { getCreditScoreOrderStatus } from "../../api/creditScore";
import {
  creditBureauById,
  type CreditBureauId,
} from "../../constants/creditBureaus";
import useSEO from "../../hooks/useSEO";

interface VerifiedScoreLocationState {
  verifiedOrder?: CreditReportOrder;
  verifiedResult?: CreditReportResultData | null;
}

const KnowYourScorePage = () => {
  useSEO({
    title: "Know Your Credit Score — TransUnion CIBIL & CRIF Report",
    description:
      "View your credit score, accounts, enquiries and score factors from your TransUnion CIBIL or CRIF High Mark credit report.",
    path: "/know-your-score",
  });

  const location = useLocation();
  const locationState = location.state as VerifiedScoreLocationState | null;
  const [searchParams] = useSearchParams();
  const orderIdParam = searchParams.get("orderId")?.trim() || "";

  const [order, setOrder] = useState<CreditReportOrder | null>(
    () => locationState?.verifiedOrder ?? null,
  );
  const [report, setReport] = useState<CreditReportResultData | null>(() => {
    if (locationState?.verifiedResult) return locationState.verifiedResult;
    return locationState?.verifiedOrder ? toCreditReportResult(locationState.verifiedOrder) : null;
  });
  useEffect(() => {
    if (order || !orderIdParam) return;
    let active = true;
    getCreditScoreOrderStatus(orderIdParam)
      .then((response) => {
        if (!active) return;
        const bureauId: CreditBureauId =
          (response.bureau ?? "").toLowerCase() === "crif" ? "crif" : "cibil";
        const bureau = creditBureauById(bureauId);
        const base: CreditReportOrder = {
          orderId: orderIdParam,
          bureauId,
          bureauName: bureau?.name ?? "TransUnion CIBIL",
          shortName: bureau?.shortName ?? "TransUnion",
          amount: typeof response.amount === "number" ? response.amount : 0,
          priceLabel: typeof response.amount === "number" ? `₹${response.amount}` : "",
          status: response.status,
          updatedAt: new Date().toISOString(),
        };
        const updated = mergeOrderStatus(base, response);
        setOrder(updated);
        const liveResult = toCreditReportResult(updated);
        if (liveResult) setReport(liveResult);
      })
      .catch(() => {
      });
    return () => {
      active = false;
    };
  }, [order, orderIdParam]);

  return (
    <>
      <HeroShell className="min-h-0">
        <HeroBreadcrumb label="Know Your Score" />
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-(--brand-yellow)">
          Credit report
        </p>
        <h1 className={`${HERO_HEADING} mt-1.5 wrap-break-word`}>
          Your Credit{" "}
          <span style={{ color: "var(--brand-yellow)" }}>Report</span>
        </h1>
        <p className="mt-3 max-w-3xl text-sm font-medium leading-relaxed text-sky-100/85 sm:text-base">
          View your score, personal details, accounts, enquiries and score factors from this bureau report.
        </p>
      </HeroShell>

      {report && <CreditReportResult result={report} />}
    </>
  );
};

export default KnowYourScorePage;
