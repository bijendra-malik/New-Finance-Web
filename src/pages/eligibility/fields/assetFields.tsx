import type { ProductFieldProps } from "./types";
import { AmountField, FieldLabel, FieldError, OptionPills } from "../fieldControls";
import { CARATS, OCCUPATIONS, incomeCopyFor, incomeIsAnnual } from "../formState";
import { fieldClass } from "../../../utils/formatters";
import OccupationFilter from "./OccupationFilter";
import CoApplicantFields from "./coApplicantFields";

const AssetIncomeFields = ({
  idPrefix,
  salariedIncomePlaceholder,
  form,
  errors,
  set,
}: Pick<ProductFieldProps, "form" | "errors" | "set"> & { idPrefix: string; salariedIncomePlaceholder: string }) => (
  <>
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <OccupationFilter
          value={form.occupation}
          options={OCCUPATIONS}
          onChange={(next) => set("occupation", next)}
        />
      </div>
      <AmountField
        id={`${idPrefix}-income`}
        label={incomeCopyFor(form.occupation).label}
        value={form.monthlyIncome}
        onChange={(next) => set("monthlyIncome", next)}
        error={errors.monthlyIncome}
        placeholder={incomeIsAnnual(form.occupation) ? "e.g. 12,00,000" : salariedIncomePlaceholder}
        hint={incomeCopyFor(form.occupation).hint}
        required
      />
      <AmountField
        id={`${idPrefix}-emi`}
        label="Total Existing Monthly EMI"
        value={form.existingEmi}
        onChange={(next) => set("existingEmi", next)}
        error={errors.existingEmi}
        placeholder="e.g. 8,000"
        hint="Enter 0 If You Have No EMI"
        required
      />
    </div>

    <CoApplicantFields
      form={form}
      set={set}
      incomeField="coApplicantIncome"
      id={`${idPrefix}-coapplicant`}
      incomeLabel="Monthly Net Income"
      incomeHint="Net Income After Tax Deductions"
      emiLabel="Total Existing Monthly EMI"
      emiHint="Counted At Credit Assessment"
      errors={errors}
    />
  </>
);

const AssetFields = ({ product, form, errors, set }: ProductFieldProps) => (
  <>
    {product.family === "gold" && (
      <div className="space-y-5">
        <OptionPills
          label="Gold purity"
          value={form.goldCarat}
          options={CARATS.map((carat) => ({ value: carat, label: `${carat}K` }))}
          onChange={(next) => set("goldCarat", next)}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="elig-gold-weight" required>Gold weight (grams)</FieldLabel>
            <input
              id="elig-gold-weight"
              type="number"
              min={1}
              step={1}
              value={form.goldGrams}
              placeholder="Net Weight, No Stones Or Thread"
              onChange={(event) => set("goldGrams", event.target.value)}
              className={`${fieldClass(errors.goldGrams)} placeholder:text-[12.5px]`}
            />
            <FieldError>{errors.goldGrams}</FieldError>
          </div>

          <AmountField
            id="elig-gold-rate"
            label={`Gold rate per gram (${form.goldCarat}K)`}
            value={form.goldRate}
            onChange={(next) => set("goldRate", next)}
            error={errors.goldRate}
            placeholder="e.g. 7,200"
            hint="Today's Rate For This Purity"
            required
          />
        </div>

        <AssetIncomeFields
          idPrefix="elig-gold"
          salariedIncomePlaceholder="e.g. 60,000"
          form={form}
          errors={errors}
          set={set}
        />
      </div>
    )}

    {product.family === "share" && (
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-share-value"
            label="Market value of shares"
            value={form.shareValue}
            onChange={(next) => set("shareValue", next)}
            error={errors.shareValue}
            placeholder="e.g. 10,00,000"
            hint="Value Of The Shares Pledged"
            required
          />
          <AmountField
            id="elig-share-exposure"
            label="Existing loan against these shares (optional)"
            value={form.shareExposure}
            onChange={(next) => set("shareExposure", next)}
            placeholder="e.g. 0"
            hint="Deducted From The Limit"
          />
        </div>

        <AssetIncomeFields
          idPrefix="elig-share"
          salariedIncomePlaceholder="e.g. 1,00,000"
          form={form}
          errors={errors}
          set={set}
        />
      </div>
    )}
  </>
);

export default AssetFields;
