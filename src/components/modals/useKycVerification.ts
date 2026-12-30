import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { verifyPan } from "../../api/kyc";
import { getApiErrorMessage } from "../../utils/apiError";
import { aadhaarProblem, dobProblem, nameProblem, panProblem } from "./applicationModalHelpers";

interface PanVerification {
  token: string;
  name: string;
  pan: string;
  dob: string;
}

const panErrorMessage = (message: string): string =>
  /provider request failed/i.test(message)
    ? "We could not verify this PAN. Check your name, PAN and date of birth."
    : message;

export const useKycVerification = ({
  fullName, dob, pan, aadhaar, setFieldErrors,
}: {
  fullName: string;
  dob: string;
  pan: string;
  aadhaar: string;
  setFieldErrors: Dispatch<SetStateAction<Record<string, string>>>;
}) => {
  const [panVerification, setPanVerification] = useState<PanVerification | null>(null);
  const [panVerifyBusy, setPanVerifyBusy] = useState(false);
  const [verifiedAadhaar, setVerifiedAadhaar] = useState("");

  const panVerified =
    panVerification !== null &&
    panVerification.pan === pan &&
    panVerification.name === fullName.trim().toUpperCase() &&
    panVerification.dob === dob;
  const aadhaarVerified = verifiedAadhaar !== "" && verifiedAadhaar === aadhaar;

  const handleVerifyPan = async () => {
    if (panVerifyBusy) return;
    const name = fullName.trim().toUpperCase();
    const problems: Record<string, string> = {};
    const nameIssue = nameProblem(fullName);
    if (nameIssue) problems.fullName = nameIssue;
    const dobIssue = dobProblem(dob);
    if (dobIssue) problems.dob = dobIssue;
    const panIssue = panProblem(pan);
    if (panIssue) problems.pan = panIssue;
    if (Object.keys(problems).length > 0) {
      setFieldErrors((p) => ({ ...p, ...problems }));
      return;
    }

    setPanVerifyBusy(true);
    setFieldErrors((p) => ({ ...p, pan: "" }));
    try {
      const response = await verifyPan({ name, panNumber: pan, dob, consent: true });
      if (!response.success || !response.verificationToken) {
        const message = panErrorMessage(
          response.message || "PAN verification failed. Check your name, PAN and date of birth.",
        );
        setFieldErrors((p) => ({ ...p, pan: message }));
        return;
      }
      setPanVerification({ token: response.verificationToken, name, pan, dob });
      setFieldErrors((p) => ({ ...p, pan: "" }));
    } catch (err) {
      const message = panErrorMessage(
        getApiErrorMessage(err, "We could not verify PAN just now. Please try again."),
      );
      setFieldErrors((p) => ({ ...p, pan: message }));
    } finally {
      setPanVerifyBusy(false);
    }
  };

  const handleVerifyAadhaar = () => {
    const issue = aadhaarProblem(aadhaar);
    if (issue) {
      setFieldErrors((p) => ({ ...p, aadhaar: issue }));
      return;
    }
    setVerifiedAadhaar(aadhaar);
    setFieldErrors((p) => ({ ...p, aadhaar: "" }));
  };

  const resetVerification = () => {
    setPanVerification(null);
    setPanVerifyBusy(false);
    setVerifiedAadhaar("");
  };

  return {
    panVerification,
    panVerified,
    panVerifyBusy,
    aadhaarVerified,
    handleVerifyPan,
    handleVerifyAadhaar,
    resetVerification,
  };
};
