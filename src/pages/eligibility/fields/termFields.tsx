import { useState } from "react";
import type { FormState } from "../formState";
import { RENTAL_HAIRCUT, type ProductSpec } from "../models";
import { AddFieldButton, AmountField, PlainField, RemoveButton, SelectField } from "../fieldControls";
import { LAP_CITIES, LAP_PROPERTY_TYPES, LAP_USAGES } from "../formState";
import { SALARIED } from "../../../constants/masters";

interface Props {
  product: ProductSpec;
  form: FormState;
  errors: Record<string, string>;
  set: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
  occupation: string;
  occupationOptions: readonly string[];
  incomeLabel: string;
  incomeHint: string;
  asset: ProductSpec["asset"];
  assetLtv: number;
}

const CoApplicantFields = ({ form, set }: Pick<Props, "form" | "set">) => {
  const [open, setOpen] = useState(false);
  const remove = () => {
    set("coApplicantIncome", "");
    set("coApplicantEmi", "");
    setOpen(false);
  };

  if (!open) return <AddFieldButton label="Add Co-Applicant" onClick={() => setOpen(true)} />;

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-(--brand-dark)">Co-applicant</p>
        <RemoveButton label="Remove" onClick={remove} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <AmountField
          id="elig-coapplicant"
          label="Monthly Net Income (optional)"
          value={form.coApplicantIncome}
          onChange={(next) => set("coApplicantIncome", next)}
          placeholder="e.g. 60,000"
          hint="Added To The Applicant's Income"
        />
        <AmountField
          id="elig-coapplicant-emi"
          label="Total Existing Monthly EMI (optional)"
          value={form.coApplicantEmi}
          onChange={(next) => set("coApplicantEmi", next)}
          placeholder="e.g. 5,000"
          hint="Counted With The Applicant's EMIs"
        />
      </div>
    </div>
  );
};

const TermFields = ({ product, form, errors, set, occupation, occupationOptions, incomeLabel, incomeHint, asset, assetLtv }: Props) => (
  <>
    {product.family === "term" && (
      <div className="space-y-5">
        {occupationOptions.length > 0 && (
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-(--brand-dark)">Occupation</p>
            <div className="flex flex-col gap-1.5 rounded-xl bg-slate-100 p-1 sm:flex-row sm:flex-wrap">
              {occupationOptions.map((option) => {
                const active = option === occupation;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => set("occupation", option)}
                    aria-pressed={active}
                    className={`flex-1 cursor-pointer rounded-lg px-3 py-2 text-[12px] font-bold transition-all ${active ? "bg-white text-(--brand-navy) shadow-sm" : "text-slate-500 hover:text-slate-700"
                      }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-income"
            label={incomeLabel}
            value={form.monthlyIncome}
            onChange={(next) => set("monthlyIncome", next)}
            error={errors.monthlyIncome}
            placeholder={occupation === SALARIED ? "e.g. 75,000" : "e.g. 12,00,000"}
            hint={incomeHint}
            required
          />
          <AmountField
            id="elig-emi"
            label="Total Existing Monthly EMI"
            value={form.existingEmi}
            onChange={(next) => set("existingEmi", next)}
            error={errors.existingEmi}
            placeholder="e.g. 12,000"
            hint="Enter 0 If You Have No EMI"
            required
          />
        </div>

        {(product.key === "home" || product.key === "lap") && <CoApplicantFields form={form} set={set} />}

        {product.key === "vehicleLoan" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <PlainField
              id="elig-vehicle-company"
              label="Vehicle company name"
              value={form.vehicleCompany}
              onChange={(next) => set("vehicleCompany", next)}
              placeholder="e.g. Maruti Suzuki"
              error={errors.vehicleCompany}
            />
            <PlainField
              id="elig-vehicle-model"
              label="Model number"
              value={form.vehicleModel}
              onChange={(next) => set("vehicleModel", next)}
              placeholder="e.g. Swift VXi"
              error={errors.vehicleModel}
            />
          </div>
        )}

        {asset && (
          <AmountField
            id={`elig-${asset.field}`}
            label={asset.label}
            value={form[asset.field]}
            onChange={(next) => set(asset.field, next)}
            error={errors[asset.field]}
            placeholder={product.key === "vehicleLoan" ? "e.g. 12,00,000" : "e.g. 80,00,000"}
            required
            hint={
              product.key === "lap"
                ? `Up To ${Math.round(assetLtv * 100)}% Funding Against Current Market Value Of The Property`
                : undefined
            }
          />
        )}

        {product.key === "lap" && (
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <SelectField
                id="elig-lap-property-type"
                label="Property type"
                value={form.lapPropertyType}
                onChange={(next) => set("lapPropertyType", next)}
                options={LAP_PROPERTY_TYPES.map((option) => ({ value: option, label: option }))}
                required
              />
              <SelectField
                id="elig-lap-city"
                label="City"
                value={form.lapCity}
                onChange={(next) => set("lapCity", next)}
                options={LAP_CITIES}
                required
              />
              <SelectField
                id="elig-lap-usage"
                label="Property usage"
                value={form.lapUsage}
                onChange={(next) => set("lapUsage", next)}
                options={LAP_USAGES.map((option) => ({ value: option, label: option }))}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {form.lapPropertyType === "Other" && (
                <PlainField
                  id="elig-lap-property-other"
                  label="Property type"
                  value={form.lapPropertyOther}
                  onChange={(next) => set("lapPropertyOther", next)}
                  placeholder="e.g. Agricultural Land, Warehouse"
                  error={errors.lapPropertyOther}
                  required
                />
              )}
              {form.lapUsage === "Rented Out" && (
                <AmountField
                  id="elig-lap-rent"
                  label="Monthly rent received"
                  value={form.lapRent}
                  onChange={(next) => set("lapRent", next)}
                  error={errors.lapRent}
                  placeholder="e.g. 25,000"
                  hint={`${Math.round(RENTAL_HAIRCUT * 100)}% Of Rent Counts As Income`}
                  required
                />
              )}
              <div className={(form.lapUsage === "Rented Out") === (form.lapPropertyType === "Other") ? "sm:col-span-2" : undefined}>
                <AmountField
                  id="elig-lap-existing-loan"
                  label="Existing loan on this property (optional)"
                  value={form.lapExistingLoan}
                  onChange={(next) => set("lapExistingLoan", next)}
                  placeholder="e.g. 15,00,000 or 0"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    )}

  </>
);

export default TermFields;
