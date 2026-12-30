import { Link } from "react-router-dom";
import OtpEntryPanel from "../status/OtpEntryPanel";
import FranchiseIcon from "../ui/FranchiseIcon";
import { CARD, PRIMARY_BUTTON_BG, TILE_GRADIENT } from "./franchiseStyles";
import type { FranchisePlan } from "./franchiseData";
import type { FranchiseFormValues } from "./franchiseFormConfig";

const PANEL = `${CARD} overflow-hidden`;
const SUMMARY_LIST =
  "mx-auto mt-6 max-w-md divide-y divide-dashed divide-slate-200 rounded-xl border border-dashed border-(--brand-navy-44) bg-(--brand-navy-14) px-4 py-1 text-left text-[12.5px]";
const SUMMARY_ROW = "flex justify-between gap-4 py-2.5";
const LOGIN_BTN =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-[15px] font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:scale-[0.98] active:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

const SuccessIcon = () => (
  <span
    className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-[0_14px_28px_-16px_rgba(6,106,156,0.7)]"
    style={TILE_GRADIENT}
  >
    <FranchiseIcon name="check" filled className="h-7 w-7" />
  </span>
);

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="flex items-center justify-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-(--brand-navy)">
    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-(--brand-teal)" />
    {children}
  </span>
);

interface SubmittedPanelProps {
  values: FranchiseFormValues;
  selectedPlan?: FranchisePlan;
  /** The API-result modal, rendered alongside the confirmation. */
  popup: React.ReactNode;
}

/** Franchisee application received — credentials follow once the team approves. */
export const SubmittedPanel = ({ values, selectedPlan, popup }: SubmittedPanelProps) => (
  <>
    <div className={PANEL}>
      <div className="h-1.5" style={TILE_GRADIENT} />
      <div className="px-5 py-8 text-center sm:px-8">
        <SuccessIcon />
        <Eyebrow>Application Received</Eyebrow>
        <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900">Application submitted</h3>
        <p className="mx-auto mt-2 max-w-lg text-[13.5px] leading-relaxed text-slate-600">
          Your mobile number is verified and your franchise application has been received. Our team
          will review your details — once approved, sign in with your{" "}
          <strong className="font-bold text-slate-800">Franchisee ID and the PAN number from this application</strong>.
        </p>

        <dl className={SUMMARY_LIST}>
          {[
            ["Applicant", values.fullName],
            ["Business", values.businessName],
            ["PAN", values.pan],
            ["Location", `${values.city}, ${values.state} — ${values.pincode}`],
            ["Plan", selectedPlan ? `${selectedPlan.duration} — ${selectedPlan.fee}` : "—"],
          ].map(([k, v]) => (
            <div key={k} className={SUMMARY_ROW}>
              <dt className="font-bold uppercase tracking-wider text-slate-500">{k}</dt>
              <dd className="text-right font-semibold text-slate-800">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link to="/franchise-login" className={LOGIN_BTN} style={PRIMARY_BUTTON_BG}>
            Go to Franchisee Login →
          </Link>
        </div>
      </div>
    </div>
    {popup}
  </>
);

interface OtpStagePanelProps {
  maskedMobile?: string;
  otp: string;
  onOtpChange: (value: string) => void;
  otpError?: string;
  apiError?: string;
  notice?: string;
  busy: boolean;
  resending: boolean;
  onVerify: (event: React.SyntheticEvent<HTMLFormElement>) => void;
  onResend: () => void;
  onChangeDetails: () => void;
}

export const OtpStagePanel = ({
  maskedMobile,
  otp,
  onOtpChange,
  otpError,
  apiError,
  notice,
  busy,
  resending,
  onVerify,
  onResend,
  onChangeDetails,
}: OtpStagePanelProps) => (
  <div className={PANEL}>
    <div className="h-1.5" style={TILE_GRADIENT} />
    <div className="px-5 py-6 sm:px-7 sm:py-7">
      <span className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-(--brand-navy)">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-(--brand-teal)" />
        Verify your mobile
      </span>
      <h3 className="mt-2.5 text-[22px] font-extrabold leading-tight tracking-tight text-slate-900">
        One step left — confirm your OTP
      </h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
        Your application has been received. Enter the OTP sent to your registered mobile number to verify your Franchisee access.
      </p>
      <div className="mt-5">
        <OtpEntryPanel
          idPrefix="ff-apply"
          maskedMobile={maskedMobile}
          otp={otp}
          onOtpChange={onOtpChange}
          otpError={otpError}
          apiError={apiError}
          notice={notice}
          busy={busy}
          resending={resending}
          onVerify={onVerify}
          onResend={onResend}
          onChangeDetails={onChangeDetails}
          verifyLabel="Verify application"
        />
      </div>
    </div>
  </div>
);
