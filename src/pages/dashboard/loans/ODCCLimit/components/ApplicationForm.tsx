import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { FORM } from "../../../../../constants/formStyles";
import { LOAN_AMOUNT_RANGES, MORE_THAN_TENURE_OPTION, MULTIPLE_TRANSACTION_BANKS, ODCC_MAX_TENURE_YEARS, ODCC_MIN_TENURE_YEARS, OTHER_OPTION } from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import { usePincodeSections } from "../../../../../hooks/usePincodeSections";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { useLoanApplicationForm } from "../../../../../components/form/useLoanApplicationForm";
import { validateEmployment, employmentPayload } from "../../../../../components/form/employmentForm";
import { PersonalDetailsSection } from "../../../../../components/form/PersonalDetailsSection";
import IncomeDetailsSection from "../../../../../components/form/IncomeDetailsSection";
import { ExistingLoanExposureSection } from "../../../../../components/form/ExistingLoanExposureSection";
import { stripOther, validateLoanAmount, validatePersonalDetails, validateTenure } from "../../../../../utils/validation";
import { AmountField, FieldLabel, FormCard, PincodeInputField, SelectField, SelectWithOther, TenureYearsField, TextField } from "../../../../../components/form/FormControls";
import { buildProductSections } from "./receiptSections";
import { applyODCCLimit } from "../../../../../api/loanApplications";
import type { ODCCLimitApplication } from "../../../../../api/loanApplications";
import { exposureState } from "../../shared/exposure";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's ODCCLimit document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { ODCCLimitApplication } from "../../../../../api/loanApplications";

const UNSECURED = "Unsecured";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: ODCCLimitApplication) => void;
}
interface FormData {
  fullName:string; mobile:string; email:string; dob:string; panNumber:string;
  state:string; city:string; pincode:string; residenceStatus:string; residenceStatusOther:string;
  collateralPropertyType:string; collateralPropertyTypeOther:string;
  collateralPropertyMarketValue:number; collateralPropertyAge:string;
  collateralPropertyState:string; collateralPropertyCity:string; collateralPropertyPincode:string;
  employmentType:string;
  companyName:string; companyType:string; companyTypeOther:string; monthlyNetSalary:number; salaryReceivedAs:string; salaryBankName:string; salaryBankNameOther:string;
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
    collateralPropertyType:"", collateralPropertyTypeOther:"",
    collateralPropertyMarketValue:0, collateralPropertyAge:"",
    collateralPropertyState:"", collateralPropertyCity:"", collateralPropertyPincode:"",
    employmentType:"",
    companyName:"", companyType:"", companyTypeOther:"", monthlyNetSalary:0, salaryReceivedAs:"", salaryBankName:"", salaryBankNameOther:"",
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
    () => [...masters.odCcEmploymentTypes],
    [masters.odCcEmploymentTypes]
  );

  const { hasExposure, pillBanksSelected, pillLoanTypesSelected } =
    exposureState(form.existingEMI, form.existingLoanAmount, [form.existingBanks], [form.existingLoanTypes]);

  const { onPincodeResolved, mismatchErrors } = usePincodeSections({ set: (key, value) => set(key as keyof FormData, value), loadCities, sections: ["residence", "business", "collateralProperty"] });

  const collateralPropertyCityOptions = useMemo(
    () => loadCities(form.collateralPropertyState),
    [form.collateralPropertyState, loadCities]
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
    validateLoanAmount(draft, e, LOAN_AMOUNT_RANGES.odCc);
    validateTenure(draft, e, ODCC_MAX_TENURE_YEARS, ODCC_MIN_TENURE_YEARS);

    if(!draft.collateralPropertyType) e.collateralPropertyType="Please select what you wish to take the limit against";
    else if(draft.collateralPropertyType===OTHER_OPTION&&!draft.collateralPropertyTypeOther.trim()) e.collateralPropertyTypeOther="Please mention collateral property type";

    if(draft.collateralPropertyType!==UNSECURED){
      if(!draft.collateralPropertyMarketValue) e.collateralPropertyMarketValue="Collateral property market value is required";
      else if(draft.collateralPropertyMarketValue>1000000000) e.collateralPropertyMarketValue="Market value cannot exceed ₹1,00,00,00,000";
      if(!draft.collateralPropertyAge.trim()) e.collateralPropertyAge="Collateral property age is required";
      else if(parseInt(draft.collateralPropertyAge)>150) e.collateralPropertyAge="Property age cannot exceed 150 years";
      if(!draft.collateralPropertyState) e.collateralPropertyState="Collateral property state is required";
      if(!draft.collateralPropertyCity) e.collateralPropertyCity="Collateral property city is required";
      if(!draft.collateralPropertyPincode) e.collateralPropertyPincode="Collateral property pincode is required";
      else if(!/^[1-9]\d{5}$/.test(draft.collateralPropertyPincode)) e.collateralPropertyPincode="Enter valid 6-digit pincode";
    }

    if(!draft.existingEMI.trim()) e.existingEMI="Existing Total EMI is required (enter 0 if none)";
    if(!draft.existingLoanAmount.trim()) e.existingLoanAmount="Existing Loan Amount is required (enter 0 if none)";
    else if(parseInt(draft.existingEMI)>parseInt(draft.existingLoanAmount)) e.existingEMI="Existing Total EMI cannot be greater than Existing Loan Amount (Total)";
    if((pillBanksSelected||pillLoanTypesSelected)&&!hasExposure) e.existingEMI="Since existing loan banks/types are selected, existing EMI or existing loan amount must be greater than 0 (unselect both if you have no existing loans)";

    if(!draft.employmentType) e.employmentType="Employment type is required";

    validateEmployment(draft, e);

    validatePersonalDetails(draft, e, { panExample: true });

  Object.assign(e, mismatchErrors(draft));
  return e;
  };

  const {
    set, errors, shellProps, touch, untouch,
  } = useLoanApplicationForm<ODCCLimitApplication, FormData>({
    form, setForm, computeErrors,
    submit: async () => {      const app = {
      product:"odCcLimit" as const,
      fullName:form.fullName, mobile:form.mobile, email:form.email,
            dob:new Date(form.dob).toISOString(), panNumber:form.panNumber.toUpperCase(),
            state:form.state, city:form.city, pincode:form.pincode,
            residenceStatus:form.residenceStatus===OTHER_OPTION?OTHER_OPTION:form.residenceStatus,
            residenceStatusOther:form.residenceStatus===OTHER_OPTION?(form.residenceStatusOther.trim()||undefined):undefined,
            collateralPropertyType:form.collateralPropertyType===OTHER_OPTION?OTHER_OPTION:form.collateralPropertyType,
            collateralPropertyTypeOther:form.collateralPropertyType===OTHER_OPTION?(form.collateralPropertyTypeOther.trim()||undefined):undefined,
            collateralPropertyMarketValue:form.collateralPropertyType===UNSECURED?0:form.collateralPropertyMarketValue,
            collateralPropertyAge:form.collateralPropertyType===UNSECURED?0:parseInt(form.collateralPropertyAge)||0,
            collateralPropertyState:form.collateralPropertyType===UNSECURED?"":form.collateralPropertyState,
            collateralPropertyCity:form.collateralPropertyType===UNSECURED?"":form.collateralPropertyCity,
            collateralPropertyPincode:form.collateralPropertyType===UNSECURED?"":(form.collateralPropertyPincode),
            ...employmentPayload(form),
            loanAmount:form.loanAmount,
            loanTenure:form.loanTenureYears===MORE_THAN_TENURE_OPTION?form.loanTenureYearsCustom:form.loanTenureYears,
            existingEMI:parseInt(form.existingEMI)||0, existingLoanAmount:parseInt(form.existingLoanAmount)||0,
            existingBanks:stripOther(form.existingBanks), otherBankList:form.existingBanksOther,
            existingLoanTypes:stripOther(form.existingLoanTypes), otherLoanList:form.existingLoanTypesOther,
          };
          const res = await applyODCCLimit(app);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="OD CC Limit"
      headline="Unlock the best OD CC Limit offers suitable for your needs from 43+ lenders"
      buildSections={buildProductSections}
      {...shellProps}
    >

      {/* LIMIT REQUIREMENTS */}
      <FormCard title="Limit Requirements" subtitle="How much do you need and for how long?">
        <div className={FORM.grid}>
          <div id="loanAmount"><FieldLabel label="Required OD / CC Limit" required/>
            <AmountField value={form.loanAmount===0?"":String(form.loanAmount)} onChange={v=>set("loanAmount",parseInt(v)||0)} placeholder="Enter Amount In INR" err={errors.loanAmount}/>
          </div>
          <TenureYearsField
            id="loanTenureYears" label="Required Renewal Tenure (in years)" required
            value={form.loanTenureYears} onChange={v=>set("loanTenureYears",v)}
            customValue={form.loanTenureYearsCustom} onCustomChange={v=>set("loanTenureYearsCustom",v)}
            options={masters.odCcTenureYears} maxYears={ODCC_MAX_TENURE_YEARS} minYears={ODCC_MIN_TENURE_YEARS} err={errors.loanTenureYears} customErr={errors.loanTenureYearsCustom}
          />
          <SelectWithOther
            id="collateralPropertyType" label="Wish To Take OD/CC Limit Against" required
            value={form.collateralPropertyType} onChange={v=>{
              set("collateralPropertyType",v);
              if(v!==OTHER_OPTION) set("collateralPropertyTypeOther","");
              if(v===UNSECURED){
                setForm(p=>({
                  ...p, collateralPropertyType:v, collateralPropertyTypeOther:"",
                  collateralPropertyMarketValue:0, collateralPropertyAge:"",
                  collateralPropertyState:"", collateralPropertyCity:"", collateralPropertyPincode:"",
                }));
                untouch([
                  "collateralPropertyMarketValue", "collateralPropertyAge",
                  "collateralPropertyState", "collateralPropertyCity", "collateralPropertyPincode",
                ]);
              }
            }} options={masters.odCcLimitAgainstTypes} err={errors.collateralPropertyType}
            otherId="collateralPropertyTypeOther" otherLabel="Mention Collateral Property Type"
            otherValue={form.collateralPropertyTypeOther} onOtherChange={v=>set("collateralPropertyTypeOther",v)}
            otherPlaceholder="Enter property type" otherErr={errors.collateralPropertyTypeOther}
          />
          {form.collateralPropertyType!==UNSECURED&&(<>
            <div id="collateralPropertyMarketValue"><FieldLabel label="Collateral Property Market Value (Approx)" required/>
              <AmountField value={form.collateralPropertyMarketValue===0?"":String(form.collateralPropertyMarketValue)} onChange={v=>set("collateralPropertyMarketValue",parseInt(v)||0)} placeholder="Enter Amount In INR" err={errors.collateralPropertyMarketValue}/>
            </div>
            <div id="collateralPropertyAge"><FieldLabel label="Collateral Property Age (in years)" required/>
              <TextField type="number" value={form.collateralPropertyAge} onChange={v=>set("collateralPropertyAge",v.replace(/\D/g,""))}
                placeholder="In Years" err={errors.collateralPropertyAge}/>
            </div>
            <PincodeInputField
              id="collateralPropertyPincode" label="Collateral Property Pincode"
              value={form.collateralPropertyPincode} onChange={v=>set("collateralPropertyPincode",v)}
 onResolved={r=>onPincodeResolved("collateralProperty",r)} err={errors.collateralPropertyPincode}
            />
            <div id="collateralPropertyState"><FieldLabel label="Collateral Property State" required/>
              <SelectField value={form.collateralPropertyState} onChange={v=>{
                set("collateralPropertyState",v); set("collateralPropertyCity",""); loadCities(v);
              }} options={masters.states} placeholder="Select" err={errors.collateralPropertyState}/>
            </div>
            <div id="collateralPropertyCity"><FieldLabel label="Collateral Property City" required/>
              <SelectField value={form.collateralPropertyCity} onChange={v=>set("collateralPropertyCity",v)}
                options={collateralPropertyCityOptions} placeholder={form.collateralPropertyState?"Select city":"Select state first"} disabled={!form.collateralPropertyState} err={errors.collateralPropertyCity}/>
            </div>
          </>)}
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
          datePickerPortalId="odcc-business-established-datepicker-portal"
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
