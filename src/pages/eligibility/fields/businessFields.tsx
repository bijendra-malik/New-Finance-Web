import type { FormState } from "../formState";
import { type ProductSpec } from "../models";
import { OCCUPATIONS, incomeCopyFor, incomeIsAnnual } from "../formState";
import {
  DSCR_MIN,
  PROJECT_MIN_CONTRIBUTION,
  RENTAL_HAIRCUT,
  WC_TURNOVER_BANK_FINANCE,
} from "../models";
import { AmountField, InfoTooltip } from "../fieldControls";
import CoApplicantFields from "./coApplicantFields";
import OccupationFilter from "./OccupationFilter";

interface Props {
  product: ProductSpec;
  form: FormState;
  errors: Record<string, string>;
  set: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
}

const DscrTooltip = () => (
  <InfoTooltip label="What is DSCR?">
    DSCR (Debt Service Coverage Ratio) is the projected cash flow divided by the loan's EMI, so it shows how many
    times over the income covers the repayment. Lenders want at least {DSCR_MIN}× cover, so the EMI is capped at that
    monthly figure ÷ {DSCR_MIN} and the loan is sized from that EMI over the tenure.
  </InfoTooltip>
);

const BusinessFields = ({ product, form, errors, set }: Props) => (
  <>
    {product.family === "wc" && (
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-wc-turnover"
            label="Annual business turnover"
            value={form.turnover}
            onChange={(next) => set("turnover", next)}
            error={errors.turnover}
            placeholder="e.g. 2,00,00,000"
            hint="Previous 12 Months' Turnover"
            required
          />
          <AmountField
            id="elig-wc-stock"
            label="Stock / inventory"
            value={form.stock}
            onChange={(next) => set("stock", next)}
            error={errors.stock}
            placeholder="e.g. 20,00,000"
            hint="Paid Stock At Cost"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-wc-debtors"
            label="Payments due from customers"
            value={form.debtors}
            onChange={(next) => set("debtors", next)}
            error={errors.debtors}
            placeholder="e.g. 10,00,000"
            hint="Within The Last 90 Days"
          />
          <AmountField
            id="elig-wc-ocl"
            label="Other short-term liabilities"
            value={form.otherCurrentLiabilities}
            onChange={(next) => set("otherCurrentLiabilities", next)}
            placeholder="e.g. 4,00,000"
            hint="Trade Creditors And Payables, Excluding Bank Loans"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-wc-emi"
            label="Total existing monthly EMI"
            value={form.existingEmi}
            onChange={(next) => set("existingEmi", next)}
            error={errors.existingEmi}
            placeholder="e.g. 30,000"
            hint="For Repayment Capacity"
            required
          />
          <AmountField
            id="elig-wc-existing-limit"
            label="Existing OD/CC limit (optional)"
            value={form.odExistingLimit}
            onChange={(next) => set("odExistingLimit", next)}
            placeholder="e.g. 5,00,000"
            hint="Deducted From The Limit"
          />
        </div>

        <p className="text-[11.5px] leading-4 text-slate-500">
          We assess both methods — {Math.round(WC_TURNOVER_BANK_FINANCE * 100)}% of annual business turnover, and
          drawing power on stock and receivables — and the lower figure, less any existing OD/CC limit, is your
          indicative limit.
        </p>

        <CoApplicantFields
          form={form}
          set={set}
          incomeField="coApplicantIncome"
          id="elig-wc-coapplicant"
          incomeLabel="Monthly Net Income"
          incomeHint="Declared For The Co-Applicant"
          emiLabel="Total Existing Monthly EMI"
          emiHint="Counted At Credit Assessment"
          errors={errors}
        />
      </div>
    )}

    {product.family === "project" && (
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-project-cost"
            label="Total project cost"
            value={form.projectCost}
            onChange={(next) => set("projectCost", next)}
            error={errors.projectCost}
            placeholder="e.g. 5,00,00,000"
            hint="Total Cost Of The Project"
            required
          />
          <AmountField
            id="elig-project-contribution"
            label="Promoter's Own contribution"
            value={form.projectContribution}
            onChange={(next) => set("projectContribution", next)}
            error={errors.projectContribution}
            placeholder="e.g. 1,50,00,000"
            hint={`Minimum ${Math.round(PROJECT_MIN_CONTRIBUTION * 100)}% Is Required`}
            required
          />
        </div>
        <AmountField
          id="elig-project-cashflow"
          label="Projected monthly cash flow (optional)"
          value={form.projectCashFlow}
          onChange={(next) => set("projectCashFlow", next)}
          placeholder="e.g. 12,00,000"
          hint={`Caps The Loan At A ${DSCR_MIN}× DSCR`}
          tooltip={<DscrTooltip />}
        />
      </div>
    )}

    {product.family === "commercial" && (
      <div className="space-y-5">
        <OccupationFilter
          value={form.occupation}
          options={OCCUPATIONS}
          onChange={(next) => set("occupation", next)}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-commercial-value"
            label="Property current market value"
            value={form.propertyValue}
            onChange={(next) => set("propertyValue", next)}
            error={errors.propertyValue}
            placeholder="e.g. 2,00,00,000"
            hint="Today's Market Value"
            required
          />
          <AmountField
            id="elig-commercial-rent"
            label="Expected monthly rent (optional)"
            value={form.commercialRent}
            onChange={(next) => set("commercialRent", next)}
            placeholder="e.g. 1,20,000"
            hint={`${Math.round(RENTAL_HAIRCUT * 100)}% Of Rent Counts As Income`}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-commercial-income"
            label={`Applicant ${incomeCopyFor(form.occupation).label}`}
            value={form.monthlyIncome}
            onChange={(next) => set("monthlyIncome", next)}
            error={errors.monthlyIncome}
            placeholder={incomeIsAnnual(form.occupation) ? "e.g. 18,00,000" : "e.g. 1,50,000"}
            hint={incomeCopyFor(form.occupation).hint}
            required
          />
          <AmountField
            id="elig-commercial-emi"
            label="Total Existing Monthly EMI"
            value={form.existingEmi}
            onChange={(next) => set("existingEmi", next)}
            error={errors.existingEmi}
            placeholder="e.g. 20,000"
            hint="Enter 0 If You Have No EMI"
            required
          />
        </div>
        <CoApplicantFields
          form={form}
          set={set}
          incomeField="commercialCoApplicant"
          id="elig-commercial-coapplicant"
          incomeLabel="Monthly Net Income"
          incomeHint="Added To The Applicant's Income"
          emiLabel="Total Existing Monthly EMI"
          emiHint="Counted With The Applicant's EMIs"
          errors={errors}
        />
      </div>
    )}

    {product.family === "turnover" && (
      <div className="space-y-5">
        <AmountField
          id="elig-wct-turnover"
          label="Annual business turnover"
          value={form.turnover}
          onChange={(next) => set("turnover", next)}
          error={errors.turnover}
          placeholder="e.g. 3,00,00,000"
          hint="Previous 12 Months' Turnover"
          required
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-wct-current-assets"
            label="Eligible Current Assets Value"
            value={form.wcCurrentAssets}
            onChange={(next) => set("wcCurrentAssets", next)}
            error={errors.wcCurrentAssets}
            placeholder="e.g. 60,00,000"
            hint="Inventory Plus Receivables"
            required
          />
          <AmountField
            id="elig-wct-current-liabilities"
            label="Current liabilities"
            value={form.wcCurrentLiabilities}
            onChange={(next) => set("wcCurrentLiabilities", next)}
            placeholder="e.g. 20,00,000"
            hint="Trade Creditors And Dues"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-wct-emi"
            label="Total existing monthly EMI"
            value={form.existingEmi}
            onChange={(next) => set("existingEmi", next)}
            error={errors.existingEmi}
            placeholder="e.g. 30,000"
            hint="For Repayment Capacity"
            required
          />
          <AmountField
            id="elig-wct-existing-limit"
            label="Existing working capital loans (optional)"
            value={form.wcExistingLimit}
            onChange={(next) => set("wcExistingLimit", next)}
            placeholder="e.g. 5,00,000"
            hint="Outstanding Or Sanctioned — Deducted Once"
          />
        </div>

        <CoApplicantFields
          form={form}
          set={set}
          incomeField="coApplicantIncome"
          id="elig-wct-coapplicant"
          incomeLabel="Monthly Net Income"
          incomeHint="Declared For The Co-Applicant"
          emiLabel="Total Existing Monthly EMI"
          emiHint="Counted At Credit Assessment"
          errors={errors}
        />
      </div>
    )}

  </>
);

export default BusinessFields;
