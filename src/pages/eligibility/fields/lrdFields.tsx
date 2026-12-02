import type { FormState } from "../formState";
import { type ProductSpec } from "../models";
import { AmountField, PlainField } from "../fieldControls";

interface Props {
  product: ProductSpec;
  form: FormState;
  errors: Record<string, string>;
  set: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
}

const LrdFields = ({ product, form, errors, set }: Props) => (
  <>
    {product.family === "lrd" && (
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <AmountField
            id="elig-lrd-rent"
            label="Monthly rental income"
            value={form.lrdRent}
            onChange={(next) => set("lrdRent", next)}
            error={errors.lrdRent}
            placeholder="e.g. 1,20,000"
            hint="Rent Under The Registered Lease"
            required
          />
          <PlainField
            id="elig-lrd-lease"
            label="Remaining lease tenure (years)"
            value={form.lrdLeaseYears}
            onChange={(next) => set("lrdLeaseYears", next.replace(/\D/g, ""))}
            inputMode="tel"
            maxLength={2}
            placeholder="e.g. 5"
            error={errors.lrdLeaseYears}
            required
          />
          <div className="sm:col-span-2">
            <AmountField
              id="elig-lrd-property"
              label="Property market value"
              value={form.lrdPropertyValue}
              onChange={(next) => set("lrdPropertyValue", next)}
              error={errors.lrdPropertyValue}
              placeholder="e.g. 2,50,00,000"
              hint="Current Market Value"
              required
            />
          </div>
        </div>
      </div>
    )}
  </>
);

export default LrdFields;
