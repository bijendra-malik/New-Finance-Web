import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import type { CreditBureauId } from "../../constants/creditBureaus";
import { saveCreditReportResult } from "./creditReportStore";

/**
 * Shared popup state and bureau-choice flow.
 * After a bureau is chosen, the result is saved and the Know Your Score page opens.
 */
const useCreditReportPopup = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const openPopup = useCallback(() => setOpen(true), []);
  const closePopup = useCallback(() => setOpen(false), []);

  const chooseBureau = useCallback(
    (bureauId: CreditBureauId) => {
      saveCreditReportResult(bureauId);
      setOpen(false);
      navigate(ROUTES.knowYourScore);
    },
    [navigate],
  );

  return { open, openPopup, closePopup, chooseBureau };
};

export default useCreditReportPopup;
