import { useState, type ReactNode } from "react";
import { ApplicantPrefillActionsContext, ApplicantPrefillContext } from "./applicantPrefillContext";
import type { ApplicantPrefill } from "./applicantPrefillContext";

const ApplicantPrefillProvider = ({
  value,
  children,
}: {
  value?: ApplicantPrefill;
  children: ReactNode;
}) => {
  const [applicant, setApplicant] = useState<ApplicantPrefill | null>(value ?? null);
  const resolvedValue = value ?? applicant;
  return (
    <ApplicantPrefillActionsContext.Provider value={value ? null : setApplicant}>
      <ApplicantPrefillContext.Provider value={resolvedValue}>{children}</ApplicantPrefillContext.Provider>
    </ApplicantPrefillActionsContext.Provider>
  );
};

export default ApplicantPrefillProvider;
