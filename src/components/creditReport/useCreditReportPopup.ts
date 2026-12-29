import { useCallback, useState } from "react";

const useCreditReportPopup = () => {
  const [open, setOpen] = useState(false);

  const openPopup = useCallback(() => setOpen(true), []);
  const closePopup = useCallback(() => setOpen(false), []);
  const chooseBureau = useCallback(() => setOpen(false), []);

  return { open, openPopup, closePopup, chooseBureau };
};

export default useCreditReportPopup;
