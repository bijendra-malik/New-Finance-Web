import { THEME as C } from "../../../../constants/theme";
import { FORM } from "../../../../constants/formStyles";
import { MULTIPLE_TRANSACTION_BANKS, OTHER_OPTION, type Masters } from "../../../../constants/masters";
import type { PincodeSectionName } from "../../../../hooks/usePincodeSections";
import { formatGSTIN, formatPAN } from "../../../../utils/formatters";
import type { EmploymentFormValues } from "../../../../components/form/employmentForm";
import { BusinessPlaceSection } from "../../../../components/form/BusinessPlaceSection";
import {
  AmountField,
  FieldError,
  FieldLabel,
  OtherOptionList,
  SelectField,
  SelectWithOther,
  TextField,
} from "../../../../components/form/FormControls";
import { DateField } from "../../../../components/form/DateField";
import type { BaseFormState } from "./baseFormState";

const SELF_EMPLOYED_BUSINESS = "Self Employed - Business";
const SELF_EMPLOYED_PROFESSIONAL = "Self Employed - Professional";

type FieldValue = string | number | string[];

interface BusinessIncomeSectionProps<TForm extends BaseFormState & EmploymentFormValues> {
  form: TForm;
  errors: Partial<Record<string, string>>;
  set: (key: string, value: FieldValue) => void;
  masters: Masters;
  loadCities: (state: string) => string[];
  onPincodeResolved: (section: PincodeSectionName, result: { pincode: string; state: string; city: string }) => void;
  employmentTypeOptions: readonly string[];
  onEmploymentTypeChange: (value: string) => void;
  transactionBankOptions: readonly string[];
  addTransactionBank: (value: string) => void;
  removeTransactionBank: (index: number) => void;
  businessNameLabel: string;
  businessNamePlaceholder: string;
  panPlaceholder: string;
  establishmentLabel: string;
  priorTurnoverLabel: string;
  entityLabel?: string;
  datePickerPortalId?: string;
}

const BusinessIncomeSection = <TForm extends BaseFormState & EmploymentFormValues>({
  form,
  errors,
  set,
  masters,
  loadCities,
  onPincodeResolved,
  employmentTypeOptions,
  onEmploymentTypeChange,
  transactionBankOptions,
  addTransactionBank,
  removeTransactionBank,
  businessNameLabel,
  businessNamePlaceholder,
  panPlaceholder,
  establishmentLabel,
  priorTurnoverLabel,
  entityLabel,
  datePickerPortalId = "business-established-datepicker-portal",
}: BusinessIncomeSectionProps<TForm>) => (
  <div className={FORM.grid}>
    {form.employmentType === SELF_EMPLOYED_BUSINESS && (
      <div>
        <h3 className="text-sm font-bold mt-2" style={{ color: C.dark }}>
          Business Details
        </h3>
      </div>
    )}
    <div id="employmentType">
      <FieldLabel label="Employment Type" required />
      <SelectField
        value={form.employmentType}
        onChange={onEmploymentTypeChange}
        options={employmentTypeOptions}
        placeholder="Select"
        err={errors.employmentType}
      />
    </div>

    {form.employmentType === SELF_EMPLOYED_PROFESSIONAL && (
      <>
        <SelectWithOther
          id="profession"
          label="Profession"
          required
          value={form.profession}
          onChange={(value) => {
            set("profession", value);
            if (value !== OTHER_OPTION) set("professionOther", "");
          }}
          options={masters.professions}
          err={errors.profession}
          otherId="professionOther"
          otherLabel="Mention Profession"
          otherValue={form.professionOther}
          onOtherChange={(value) => set("professionOther", value)}
          otherPlaceholder="Enter profession"
          otherErr={errors.professionOther}
        />
        <div id="currentYearTurnover">
          <FieldLabel label="Current Year Turn Over" required />
          <AmountField
            value={form.currentYearTurnover === 0 ? "" : String(form.currentYearTurnover)}
            onChange={(value) => set("currentYearTurnover", parseInt(value) || 0)}
            placeholder="Enter Amount In INR"
            err={errors.currentYearTurnover}
          />
        </div>
        <div id="priorYearTurnover">
          <FieldLabel label={priorTurnoverLabel} required />
          <AmountField
            value={form.priorYearTurnover === 0 ? "" : String(form.priorYearTurnover)}
            onChange={(value) => set("priorYearTurnover", parseInt(value) || 0)}
            placeholder="Enter Amount In INR"
            err={errors.priorYearTurnover}
          />
        </div>
        <div id="currentYearNetIncome">
          <FieldLabel label="Current Year Net Income" required />
          <AmountField
            value={form.currentYearNetIncome === 0 ? "" : String(form.currentYearNetIncome)}
            onChange={(value) => set("currentYearNetIncome", parseInt(value) || 0)}
            placeholder="Enter Amount In INR"
            err={errors.currentYearNetIncome}
          />
        </div>
        <div id="previousYearNetIncome">
          <FieldLabel label="Previous Year Net Income" required />
          <AmountField
            value={form.previousYearNetIncome === 0 ? "" : String(form.previousYearNetIncome)}
            onChange={(value) => set("previousYearNetIncome", parseInt(value) || 0)}
            placeholder="Enter Amount In INR"
            err={errors.previousYearNetIncome}
          />
        </div>
      </>
    )}

    {form.employmentType === SELF_EMPLOYED_BUSINESS && (
      <>
        <SelectWithOther
          id="businessType"
          label="Company Type"
          required
          value={form.businessType}
          onChange={(value) => {
            set("businessType", value);
            if (value !== OTHER_OPTION) set("businessTypeOther", "");
          }}
          options={masters.businessTypes}
          err={errors.businessType}
          otherId="businessTypeOther"
          otherLabel="Mention Company Type"
          otherValue={form.businessTypeOther}
          onOtherChange={(value) => set("businessTypeOther", value)}
          otherPlaceholder="Enter company type"
          otherErr={errors.businessTypeOther}
        />
        <div id="businessName">
          <FieldLabel label={businessNameLabel} required />
          <TextField
            value={form.businessName}
            onChange={(value) => set("businessName", value.slice(0, 100))}
            maxLength={100}
            placeholder={businessNamePlaceholder}
            err={errors.businessName}
          />
        </div>

        <div id="gstNumber">
          <FieldLabel label="GST No (if available)" />
          <TextField
            value={form.gstNumber}
            onChange={(value) => set("gstNumber", formatGSTIN(value))}
            placeholder="Company GST No. – 15-Character GSTIN"
            maxLength={15}
            err={errors.gstNumber}
            extraCls="uppercase tracking-wide"
          />
        </div>
        <div id="companyPanNumber">
          <FieldLabel label="Company PAN Number" required />
          <TextField
            value={form.companyPanNumber}
            onChange={(value) => set("companyPanNumber", formatPAN(value))}
            placeholder={panPlaceholder}
            maxLength={10}
            err={errors.companyPanNumber}
            extraCls="uppercase tracking-widest"
          />
        </div>

        <div id="businessEstablishedDate">
          <FieldLabel label={establishmentLabel} required />
          <DateField
            value={form.businessEstablishedDate}
            onChange={(value) => set("businessEstablishedDate", value)}
            err={errors.businessEstablishedDate}
            maxDate={new Date()}
            minDate={new Date(new Date().getFullYear() - 100, 0, 1)}
            portalId={datePickerPortalId}
          />
        </div>
        <div id="transactionBankName">
          <FieldLabel label="Transaction Bank Name" />
          <SelectField
            value={form.transactionBankName}
            onChange={(value) => {
              set("transactionBankName", value);
              if (value !== OTHER_OPTION) set("transactionBankNameOther", "");
              if (value !== MULTIPLE_TRANSACTION_BANKS) set("transactionBanks", []);
            }}
            options={transactionBankOptions}
            placeholder="Select"
            err={errors.transactionBankName}
          />
        </div>
        {form.transactionBankName === OTHER_OPTION && (
          <div id="transactionBankNameOther">
            <FieldLabel label="Mention Bank Name" required />
            <TextField
              value={form.transactionBankNameOther}
              onChange={(value) => set("transactionBankNameOther", value)}
              placeholder="Enter Bank Name"
              err={errors.transactionBankNameOther}
            />
          </div>
        )}
        {form.transactionBankName === MULTIPLE_TRANSACTION_BANKS && (
          <div className="md:col-span-2 mt-4" id="transactionBanks">
            <OtherOptionList
              label="Transaction Banks"
              placeholder="Enter Bank Name"
              items={form.transactionBanks}
              onAdd={addTransactionBank}
              onRemove={removeTransactionBank}
              color={C.teal}
            />
            <FieldError msg={errors.transactionBanks} />
          </div>
        )}

        <div id="lastYearTurnover">
          <FieldLabel label="Last Year Turnover" required />
          <AmountField
            value={form.lastYearTurnover === 0 ? "" : String(form.lastYearTurnover)}
            onChange={(value) => set("lastYearTurnover", parseInt(value) || 0)}
            placeholder="Enter Amount In INR"
            err={errors.lastYearTurnover}
          />
        </div>
        <div id="lastYearNetIncome">
          <FieldLabel label="Last Year Net Income" required />
          <AmountField
            value={form.lastYearNetIncome === 0 ? "" : String(form.lastYearNetIncome)}
            onChange={(value) => set("lastYearNetIncome", parseInt(value) || 0)}
            placeholder="Enter Amount In INR"
            err={errors.lastYearNetIncome}
          />
        </div>
        <div id="last2YearsTurnover">
          <FieldLabel label="Last (2 Years old) Turnover" />
          <AmountField
            value={form.last2YearsTurnover === 0 ? "" : String(form.last2YearsTurnover)}
            onChange={(value) => set("last2YearsTurnover", parseInt(value) || 0)}
            placeholder="Enter Amount In INR"
          />
        </div>
        <div id="last2YearsNetIncome">
          <FieldLabel label="Last (2 Years old) Net Income" />
          <AmountField
            value={form.last2YearsNetIncome === 0 ? "" : String(form.last2YearsNetIncome)}
            onChange={(value) => set("last2YearsNetIncome", parseInt(value) || 0)}
            placeholder="Enter Amount In INR"
          />
        </div>
      </>
    )}

    {(form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL) && (
      <BusinessPlaceSection
        form={form}
        set={(key, value) => set(key, value)}
        errors={errors}
        onPincodeResolved={(result) => onPincodeResolved("business", result)}
        states={masters.states}
        businessPlaceStatuses={masters.businessPlaceStatuses}
        loadCities={loadCities}
        entityLabel={entityLabel}
      />
    )}
  </div>
);

export default BusinessIncomeSection;
