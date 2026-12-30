import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import Button from "../ui/Button";
import type { BlockedNotice } from "./applicationModalHelpers";

interface ApplicationModalNoticesProps {
  apiError: string;
  blockedNotice: BlockedNotice | null;
  alreadyRegistered: boolean;
  productName: string;
  onDismissBlocked: () => void;
  onViewApplications: () => void;
  onImproveCreditScore: () => void;
}

/** Status banners shown at the top of the application modal body. */
const ApplicationModalNotices = ({
  apiError,
  blockedNotice,
  alreadyRegistered,
  productName,
  onDismissBlocked,
  onViewApplications,
  onImproveCreditScore,
}: ApplicationModalNoticesProps) => (
  <>
    {/* API-level error */}
    {apiError && (
      <div
        role="alert"
        className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-(--form-error-bg) px-3.5 py-3 text-sm text-(--form-error-text)"
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="min-w-0 leading-5">{apiError}</span>
      </div>
    )}

    {/* An earlier application for this product still blocks a new one. */}
    {blockedNotice && (
      <div
        role="status"
        className={`mb-4 rounded-xl border px-4 py-3.5 ${blockedNotice.kind === "rejected"
          ? "border-amber-200 bg-amber-50"
          : "border-slate-200 bg-slate-50"
          }`}
      >
        <div className="flex items-start gap-2.5">
          {blockedNotice.kind === "rejected"
            ? <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            : <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />}
          <div className="min-w-0">
            <p
              className={`text-xs font-bold uppercase tracking-wider ${blockedNotice.kind === "rejected" ? "text-amber-700" : "text-slate-600"
                }`}
            >
              {blockedNotice.title}
            </p>
            <p
              className={`mt-1 text-sm leading-6 ${blockedNotice.kind === "rejected" ? "text-amber-900" : "text-slate-700"
                }`}
            >
              {blockedNotice.body}
            </p>
            {blockedNotice.detail && (
              <p
                className={`mt-1.5 text-xs leading-5 ${blockedNotice.kind === "rejected" ? "text-amber-800" : "text-slate-500"
                  }`}
              >
                {blockedNotice.detail}
              </p>
            )}
          </div>
        </div>
        <div className="mt-3.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button variant="outline" className="w-full font-semibold sm:w-auto" onClick={onDismissBlocked}>
            Got it
          </Button>
          <Button variant="ghost" className="w-full font-semibold sm:w-auto" onClick={onViewApplications}>
            View my applications
          </Button>
          {blockedNotice.kind === "rejected" && (
            <Button variant="ghost" className="w-full font-semibold sm:w-auto" onClick={onImproveCreditScore}>
              How to improve your credit score
            </Button>
          )}
        </div>
      </div>
    )}

    {alreadyRegistered && (
      <div
        role="status"
        className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3"
      >
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Already in our system</p>
          <p className="mt-1 text-sm leading-6 text-emerald-800">
            This mobile number is already registered with us, so we have moved you to
            sign in. The OTP for {productName} has been sent to this number — enter it
            below to continue.
          </p>
        </div>
      </div>
    )}
  </>
);

export default ApplicationModalNotices;
