import type { FormState, FormSetter } from "../formState";
import type { ProductSpec } from "../models";

/** Props every product-specific field group receives from the page. */
export interface ProductFieldProps {
  product: ProductSpec;
  form: FormState;
  errors: Record<string, string>;
  set: FormSetter;
}
