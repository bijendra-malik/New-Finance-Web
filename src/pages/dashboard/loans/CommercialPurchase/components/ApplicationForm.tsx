import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { FORM } from "../../../../../constants/formStyles";
import { COMMERCIAL_PURCHASE_MAX_TENURE_YEARS, LOAN_AMOUNT_RANGES, MULTIPLE_TRANSACTION_BANKS, OTHER_OPTION } from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import { usePincodeSections } from "../../../../../hooks/usePincodeSections";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { useLoanApplicationForm } from "../../../../../components/form/useLoanApplicationForm";
import { validateEmployment, employmentPayload } from "../../../../../components/form/employmentForm";
import { PersonalDetailsSection } from "../../../../../components/form/PersonalDetailsSection";
import IncomeDetailsSection from "../../../../../components/form/IncomeDetailsSection";
import { ExistingLoanExposureSection } from "../../../../../components/form/ExistingLoanExposureSection";
import { stripOther, validateLoanAmount, validatePersonalDetails, validateTenure } from "../../../../../utils/validation";
import { AmountField, FieldLabel, FormCard, MORE_THAN_TENURE_OPTION, PincodeInputField, SelectField, SelectWithOther, TenureYearsField, TextField } from "../../../../../components/form/FormControls";
import { buildProductSections } from "./receiptSections";
import { applyCommercialPurchase } from "../../../../../api/loanApplications";
import type { CommercialPurchaseApplication } from "../../../../../api/loanApplications";
import { exposureState } from "../../shared/exposure";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's CommercialPurchase document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { CommercialPurchaseApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: CommercialPurchaseApplication) => void;
}
interface FormData {
  fullName:string; mobile:string; email:string; dob:string; panNumber:string;
  state:string; city:string; pincode:string; residenceStatus:string; residenceStatusOther:string;
  buyingPropertyType:string; buyingPropertyTypeOther:string; buyingPropertyMarketValue:number; buyingPropertyAge:string;
  buyingPropertyState:string; buyingPropertyCity:string; buyingPropertyPincode:string;
  employmentType:string; companyName:string; companyType:string; companyTypeOther:string; monthlyNetSalary:number; salaryReceivedAs:string; salaryBankName:string; salaryBankNameOther:string;
  businessName:string; businessType:string; businessTypeOther:string;
  gstNumber:string; companyPanNumber:string; natureOfBusiness:string; natureOfBusinessOther:string;
  industryType:string; industryTypeOther:string; subIndustry:string;
  businessEstablishedDate:string; transactionBankName:string; transactionBankNameOther:string; transactionBanks:string[];
  lastYearTurnover:number; last2YearsTurnover:number;
  lastYearNetIncome:number; last2YearsNetIncome:number;
  profession:string; professionOther:string;
  currentYearTurnover:number; priorYearTurnover:number;
  currentYearNetIncome:number; previousYearNetIncome:number;
  businessState:string; businessCity:string;
  businessPincode:string; businessPlaceStatus:string; businessPlaceStatusOther:string;
  loanAmount:number; loanTenureYears:number; loanTenureYearsCustom:number; existingEMI:string; existingLoanAmount:string;
  existingBanks:string[]; existingLoanTypes:string[]; existingBanksOther:string[]; existingLoanTypesOther:string[];
}

const ApplicationForm = ({userName="",userEmail="",onSubmit}:ApplicationFormProps) => {
  const {user} = useAuth();const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>({
    fullName:user?.name||userName, mobile:user?.mobile||"", email:user?.email||userEmail,
    dob:"", panNumber:"", state:"", city:"", pincode:"", residenceStatus:"", residenceStatusOther:"",
    buyingPropertyType:"", buyingPropertyTypeOther:"", buyingPropertyMarketValue:0, buyingPropertyAge:"",
    buyingPropertyState:"", buyingPropertyCity:"", buyingPropertyPincode:"",
    employmentType:"", companyName:"", companyType:"", companyTypeOther:"", monthlyNetSalary:0, salaryReceivedAs:"", salaryBankName:"", salaryBankNameOther:"",
    businessName:"", businessType:"", businessTypeOther:"",
    gstNumber:"", companyPanNumber:"", natureOfBusiness:"", natureOfBusinessOther:"",
    industryType:"", industryTypeOther:"", subIndustry:"",
    businessEstablishedDate:"", transactionBankName:"", transactionBankNameOther:"", transactionBanks:[],
    lastYearTurnover:0, last2YearsTurnover:0, lastYearNetIncome:0, last2YearsNetIncome:0,
    profession:"", professionOther:"",
    currentYearTurnover:0, priorYearTurnover:0, currentYearNetIncome:0, previousYearNetIncome:0,
    businessState:"", businessCity:"",
    businessPincode:"", businessPlaceStatus:"", businessPlaceStatusOther:"",
    loanAmount:0, loanTenureYears:0, loanTenureYearsCustom:0, existingEMI:"", existingLoanAmount:"",
    existingBanks:[], existingLoanTypes:[], existingBanksOther:[], existingLoanTypesOther:[],
  });

  // Banks/loan-type pills unlock only once some existing-loan exposure is entered.
  const employmentTypeOptions = useMemo(
    () => [...masters.homeEmploymentTypes],
    [masters.homeEmploymentTypes]
  );

  const { hasExposure, pillBanksSelected, pillLoanTypesSelected } =
    exposureState(form.existingEMI, form.existingLoanAmount, [form.existingBanks], [form.existingLoanTypes]);

  const { onPincodeResolved, mismatchErrors } = usePincodeSections({ set: (key, value) => set(key as keyof FormData, value), loadCities, sections: ["residence", "business", "buyingProperty"] });

  const buyingPropertyCityOptions = useMemo(
    () => loadCities(form.buyingPropertyState),
    [form.buyingPropertyState, loadCities]
  );

  const transactionBankOptions = useMemo(() => {
    const banks = masters.banks.filter(b=>b!==OTHER_OPTION);
    return [...banks, MULTIPLE_TRANSACTION_BANKS, OTHER_OPTION];
  }, [masters.banks]);

  const employmentBranchFields: (keyof FormData)[] = [
    "companyName", "companyType", "companyTypeOther", "monthlyNetSalary", "salaryReceivedAs", "salaryBankName", "salaryBankNameOther",
    "businessName", "businessType", "businessTypeOther",
    "gstNumber", "companyPanNumber", "natureOfBusiness", "natureOfBusinessOther",
    "industryType", "industryTypeOther", "subIndustry",
    "businessEstablishedDate", "transactionBankName", "transactionBankNameOther", "transactionBanks",
    "lastYearTurnover", "last2YearsTurnover", "lastYearNetIncome", "last2YearsNetIncome",
    "profession", "professionOther",
    "currentYearTurnover", "priorYearTurnover", "currentYearNetIncome", "previousYearNetIncome",
  ];

  const setEmploymentType = (v:string) => {
    setForm(p=>({
      ...p, employmentType:v,
      companyName:"", companyType:"", companyTypeOther:"", monthlyNetSalary:0, salaryReceivedAs:"", salaryBankName:"", salaryBankNameOther:"",
      businessName:"", businessType:"", businessTypeOther:"",
      gstNumber:"", companyPanNumber:"", natureOfBusiness:"", natureOfBusinessOther:"",
      industryType:"", industryTypeOther:"", subIndustry:"",
      businessEstablishedDate:"", transactionBankName:"", transactionBankNameOther:"", transactionBanks:[],
      lastYearTurnover:0, last2YearsTurnover:0, lastYearNetIncome:0, last2YearsNetIncome:0,
      profession:"", professionOther:"",
      currentYearTurnover:0, priorYearTurnover:0, currentYearNetIncome:0, previousYearNetIncome:0,
    }));
    touch("employmentType");
    untouch(employmentBranchFields);
  };

  const addTransactionBank = (value:string) =>
    setForm(p=>({...p, transactionBanks:[...p.transactionBanks, value]}));
  const removeTransactionBank = (idx:number) =>
    setForm(p=>({...p, transactionBanks:p.transactionBanks.filter((_,i)=>i!==idx)}));

// ── Shared validation constants (used by computeErrors below) ──

  const computeErrors = (draft:FormData = form) => {
    const e:Partial<Record<keyof FormData,string>> = {};
    // Pincode ↔ State/City consistency (15) and duplicate-application detection (16) are enforced server-side; the frontend validates the pincode format itself below.
    validateLoanAmount(draft, e, LOAN_AMOUNT_RANGES.commercialPurchase);
    validateTenure(draft, e, COMMERCIAL_PURCHASE_MAX_TENURE_YEARS);

    if(!draft.buyingPropertyType) e.buyingPropertyType="Buying property type is required";
    else if(draft.buyingPropertyType===OTHER_OPTION&&!draft.buyingPropertyTypeOther.trim()) e.buyingPropertyTypeOther="Please mention buying property type";
    if(!draft.buyingPropertyMarketValue) e.buyingPropertyMarketValue="Buying property market value is required";
    else if(draft.buyingPropertyMarketValue>1000000000) e.buyingPropertyMarketValue="Market value cannot exceed ₹1,00,00,00,000";
    if(!draft.buyingPropertyAge.trim()) e.buyingPropertyAge="Buying property age is required (enter 0 if new)";
    else if(parseInt(draft.buyingPropertyAge)>150) e.buyingPropertyAge="Property age cannot exceed 150 years";
    if(!draft.buyingPropertyState) e.buyingPropertyState="Buying property state is required";
    if(!draft.buyingPropertyCity) e.buyingPropertyCity="Buying property city is required";
    if(!draft.buyingPropertyPincode) e.buyingPropertyPincode="Buying property pincode is required";
    else if(!/^[1-9]\d{5}$/.test(draft.buyingPropertyPincode)) e.buyingPropertyPincode="Enter valid 6-digit pincode";

    if(!draft.existingEMI.trim()) e.existingEMI="Existing Total EMI is required (enter 0 if none)";
    if(!draft.existingLoanAmount.trim()) e.existingLoanAmount="Existing Loan Amount is required (enter 0 if none)";
    else if(parseInt(draft.existingEMI)>parseInt(draft.existingLoanAmount)) e.existingEMI="Existing Total EMI cannot be greater than Existing Loan Amount (Total)";
    if((pillBanksSelected||pillLoanTypesSelected)&&!hasExposure) e.existingEMI="Since existing loan banks/types are selected, existing EMI or existing loan amount must be greater than 0 (unselect both if you have no existing loans)";

    if(!draft.employmentType) e.employmentType="Employment type is required";
    validateEmployment(draft, e);

    validatePersonalDetails(draft, e);

  Object.assign(e, mismatchErrors(draft));
  return e;
  };

  const {
    set, errors, shellProps, touch, untouch,
  } = useLoanApplicationForm<CommercialPurchaseApplication, FormData>({
    form, setForm, computeErrors,
    submit: async () => {      const app = {
      product:"commercialPurchase" as const,
      fullName:form.fullName, mobile:form.mobile, email:form.email,
            dob:new Date(form.dob).toISOString(), panNumber:form.panNumber.toUpperCase(),
            state:form.state, city:form.city, pincode:form.pincode,
            residenceStatus:form.residenceStatus===OTHER_OPTION?OTHER_OPTION:form.residenceStatus,
            residenceStatusOther:form.residenceStatus===OTHER_OPTION?(form.residenceStatusOther.trim()||undefined):undefined,
            buyingPropertyType:form.buyingPropertyType===OTHER_OPTION?OTHER_OPTION:form.buyingPropertyType,
            buyingPropertyTypeOther:form.buyingPropertyType===OTHER_OPTION?(form.buyingPropertyTypeOther.trim()||undefined):undefined,
            buyingPropertyMarketValue:form.buyingPropertyMarketValue,
            buyingPropertyAge:parseInt(form.buyingPropertyAge)||0,
            buyingPropertyState:form.buyingPropertyState,
            buyingPropertyCity:form.buyingPropertyCity,
            buyingPropertyPincode:form.buyingPropertyPincode,
            ...employmentPayload(form),
            loanAmount:form.loanAmount,
            loanTenure:form.loanTenureYears===MORE_THAN_TENURE_OPTION?form.loanTenureYearsCustom:form.loanTenureYears,
            existingEMI:parseInt(form.existingEMI)||0, existingLoanAmount:parseInt(form.existingLoanAmount)||0,
            existingBanks:stripOther(form.existingBanks), otherBankList:form.existingBanksOther,
            existingLoanTypes:stripOther(form.existingLoanTypes), otherLoanList:form.existingLoanTypesOther,
          };
          const res = await applyCommercialPurchase(app);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Commercial Purchase"
      headline="Unlock the best Commercial Purchase offers suitable for your needs from 43+ lenders"
      buildSections={buildProductSections}
      {...shellProps}
    >

      {/* LOAN REQUIREMENTS */}
      <FormCard title="Loan Requirements" subtitle="How much do you need and for how long?">
        <div className={FORM.grid}>
          <div id="loanAmount"><FieldLabel label="Required Loan Amount" required/>
            <AmountField value={form.loanAmount===0?"":String(form.loanAmount)} onChange={v=>set("loanAmount",parseInt(v)||0)} placeholder="Enter Amount In INR" err={errors.loanAmount}/>
          </div>
          <TenureYearsField
            id="loanTenureYears" label="Required Loan Tenure (in years)"
            value={form.loanTenureYears} onChange={v=>set("loanTenureYears",v)}
            customValue={form.loanTenureYearsCustom} onCustomChange={v=>set("loanTenureYearsCustom",v)}
            options={masters.commercialPurchaseTenureYears} maxYears={COMMERCIAL_PURCHASE_MAX_TENURE_YEARS} err={errors.loanTenureYears} customErr={errors.loanTenureYearsCustom}
          />
          <SelectWithOther
            id="buyingPropertyType" label="Buying Property Type" required
            value={form.buyingPropertyType} onChange={v=>{
              set("buyingPropertyType",v);
              if(v!==OTHER_OPTION) set("buyingPropertyTypeOther","");
            }} options={masters.commercialPropertyTypes} err={errors.buyingPropertyType}
            otherId="buyingPropertyTypeOther" otherLabel="Mention Buying Property Type"
            otherValue={form.buyingPropertyTypeOther} onOtherChange={v=>set("buyingPropertyTypeOther",v)}
            otherPlaceholder="Enter property type" otherErr={errors.buyingPropertyTypeOther}
          />
          <div id="buyingPropertyMarketValue"><FieldLabel label="Buying Property Market Value" required/>
            <AmountField value={form.buyingPropertyMarketValue===0?"":String(form.buyingPropertyMarketValue)} onChange={v=>set("buyingPropertyMarketValue",parseInt(v)||0)} placeholder="Enter Amount In INR" err={errors.buyingPropertyMarketValue}/>
          </div>
          <div id="buyingPropertyAge"><FieldLabel label="Buying Property Age" required/>
            <TextField type="number" value={form.buyingPropertyAge} onChange={v=>set("buyingPropertyAge",v.replace(/\D/g,""))}
              placeholder="In Years" err={errors.buyingPropertyAge}/>
          </div>
          <PincodeInputField
            id="buyingPropertyPincode" label="Buying Property Pincode"
            value={form.buyingPropertyPincode} onChange={v=>set("buyingPropertyPincode",v)}
 onResolved={r=>onPincodeResolved("buyingProperty",r)} err={errors.buyingPropertyPincode}
          />
          <div id="buyingPropertyState"><FieldLabel label="Buying Property State" required/>
            <SelectField value={form.buyingPropertyState} onChange={v=>{
              set("buyingPropertyState",v); set("buyingPropertyCity",""); loadCities(v);
            }} options={masters.states} placeholder="Select" err={errors.buyingPropertyState}/>
          </div>
          <div id="buyingPropertyCity"><FieldLabel label="Buying Property City" required/>
            <SelectField value={form.buyingPropertyCity} onChange={v=>set("buyingPropertyCity",v)}
              options={buyingPropertyCityOptions} placeholder={form.buyingPropertyState?"Select city":"Select state first"} disabled={!form.buyingPropertyState} err={errors.buyingPropertyCity}/>
          </div>
        </div>
      </FormCard>

      {/* INCOME DETAILS */}
            <FormCard title="Income Details" subtitle="Tell us about your employment and income">
        <IncomeDetailsSection
          form={form}
          errors={errors}
          set={set}
          masters={masters}
          employmentTypeOptions={employmentTypeOptions}
          onEmploymentTypeChange={setEmploymentType}
          onClearTransactionBanks={() => setForm(p => ({ ...p, transactionBanks: [] }))}
          transactionBankOptions={transactionBankOptions}
          addTransactionBank={addTransactionBank}
          removeTransactionBank={removeTransactionBank}
          datePickerPortalId="business-established-datepicker-portal"
          loadCities={loadCities}
          onPincodeResolved={r => onPincodeResolved("business", r)}
        />
      </FormCard>

      <ExistingLoanExposureSection form={form} set={(key, value) => set(key, value)} errors={errors}
        mergeForm={patch => setForm(p => ({ ...p, ...patch }))}
        banks={masters.banks} existingLoanTypes={masters.existingLoanTypes} />

      <PersonalDetailsSection form={form} set={(key, value) => set(key, value)} errors={errors}
        onPincodeResolved={r=>onPincodeResolved("residence",r)}
        states={masters.states} residenceStatuses={masters.residenceStatuses} loadCities={loadCities} />

    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
