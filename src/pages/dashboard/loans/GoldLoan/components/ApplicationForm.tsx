import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { THEME as C } from "../../../../../constants/theme";
import { FORM } from "../../../../../constants/formStyles";
import { GOLD_LOAN_MAX_TENURE_YEARS, LOAN_AMOUNT_RANGES, MULTIPLE_TRANSACTION_BANKS, OTHER_OPTION } from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import { usePincodeSections } from "../../../../../hooks/usePincodeSections";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { useLoanApplicationForm } from "../../../../../components/form/useLoanApplicationForm";
import { validateEmployment, employmentPayload } from "../../../../../components/form/employmentForm";
import { PersonalDetailsSection } from "../../../../../components/form/PersonalDetailsSection";
import IncomeDetailsSection from "../../../../../components/form/IncomeDetailsSection";
import { ExistingLoanExposureSection } from "../../../../../components/form/ExistingLoanExposureSection";
import { stripOther, validateLoanAmount, validatePersonalDetails, validateTenure } from "../../../../../utils/validation";
import { AmountField, FieldLabel, FormCard, MORE_THAN_TENURE_OPTION, SelectWithOther, TenureYearsField, TextField } from "../../../../../components/form/FormControls";
import { buildProductSections } from "./receiptSections";

import { applyGoldLoan } from "../../../../../api/loanApplications";
import type { GoldLoanApplication } from "../../../../../api/loanApplications";
import { exposureState } from "../../shared/exposure";

// Local type — no backend yet, this is purely the shape used to render the UI success state Field set mirrors LoanAgainstProperty's ApplicationForm.
export type { GoldLoanApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: GoldLoanApplication) => void;
}
interface FormData {
  fullName:string; mobile:string; email:string; dob:string; panNumber:string;
  state:string; city:string; pincode:string; residenceStatus:string; residenceStatusOther:string;
  typeOfLoan:string; typeOfLoanOther:string;
  goldCarats:string; goldCaratsOther:string; goldWeight:number;
  jewelryGoldWeight:number; jewelryStoneWeight:number;
  jewelryOtherMaterialName:string; jewelryOtherMaterialWeight:number;
  jewelryOtherMaterials:{name:string; weight:number}[];
  collateralPropertyMarketValue:number;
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
    typeOfLoan:"", typeOfLoanOther:"",
    goldCarats:"", goldCaratsOther:"", goldWeight:0,
    jewelryGoldWeight:0, jewelryStoneWeight:0,
    jewelryOtherMaterialName:"", jewelryOtherMaterialWeight:0, jewelryOtherMaterials:[],
    collateralPropertyMarketValue:0,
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
    () => [...masters.goldLoanEmploymentTypes],
    [masters.goldLoanEmploymentTypes]
  );

  const { hasExposure, pillBanksSelected, pillLoanTypesSelected } =
    exposureState(form.existingEMI, form.existingLoanAmount, [form.existingBanks], [form.existingLoanTypes]);

  const { onPincodeResolved, mismatchErrors } = usePincodeSections({ set: (key, value) => set(key as keyof FormData, value), loadCities, sections: ["residence", "business"] });

  const goldCaratsOptions = useMemo(
    () => form.typeOfLoan==="Jewellery" ? masters.goldCaratsJewelry : masters.goldCaratsNonJewelry,
    [form.typeOfLoan, masters.goldCaratsJewelry, masters.goldCaratsNonJewelry]
  );

  const transactionBankOptions = useMemo(() => {
    const banks = masters.banks.filter(b=>b!==OTHER_OPTION);
    return [...banks, MULTIPLE_TRANSACTION_BANKS, OTHER_OPTION];
  }, [masters.banks]);

  const setTypeOfLoan = (v:string) => {
    setForm(p=>({
      ...p, typeOfLoan:v, typeOfLoanOther:v===OTHER_OPTION?p.typeOfLoanOther:"",
      goldCarats:"", goldCaratsOther:"", goldWeight:0,
      jewelryGoldWeight:0, jewelryStoneWeight:0,
      jewelryOtherMaterialName:"", jewelryOtherMaterialWeight:0, jewelryOtherMaterials:[],
    }));
    touch("typeOfLoan");
  };

  const addJewelryOtherMaterial = () => {
    const name = form.jewelryOtherMaterialName.trim();
    if(!name || !form.jewelryOtherMaterialWeight) return;
    setForm(p=>({
      ...p,
      jewelryOtherMaterials:[...p.jewelryOtherMaterials, {name, weight:p.jewelryOtherMaterialWeight}],
      jewelryOtherMaterialName:"", jewelryOtherMaterialWeight:0,
    }));
  };
  const removeJewelryOtherMaterial = (idx:number) =>
    setForm(p=>({...p, jewelryOtherMaterials:p.jewelryOtherMaterials.filter((_,i)=>i!==idx)}));

  const setGoldCarats = (v:string) => {
    set("goldCarats",v);
    if(v!==OTHER_OPTION) set("goldCaratsOther","");
  };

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
      businessState:"", businessCity:"",
      businessPincode:"", businessPlaceStatus:"", businessPlaceStatusOther:"",
    }));
    touch("employmentType");
  };

  const addTransactionBank = (value:string) =>
    setForm(p=>({...p, transactionBanks:[...p.transactionBanks, value]}));
  const removeTransactionBank = (idx:number) =>
    setForm(p=>({...p, transactionBanks:p.transactionBanks.filter((_,i)=>i!==idx)}));

// ── Shared validation constants (used by computeErrors below) ──

  const computeErrors = (draft:FormData = form) => {
    const e:Partial<Record<keyof FormData,string>> = {};
    // Pincode ↔ State/City consistency (15) and duplicate-application detection (16) are enforced server-side; the frontend validates the pincode format itself below.
    validateLoanAmount(draft, e, LOAN_AMOUNT_RANGES.gold);
    validateTenure(draft, e, GOLD_LOAN_MAX_TENURE_YEARS);

    if(!draft.typeOfLoan) e.typeOfLoan="Please select type of loan";
    else if(draft.typeOfLoan===OTHER_OPTION&&!draft.typeOfLoanOther.trim()) e.typeOfLoanOther="Please mention type of loan";
    if(!draft.goldCarats) e.goldCarats="Please select gold Karat";
    else if(draft.goldCarats===OTHER_OPTION&&!draft.goldCaratsOther.trim()) e.goldCaratsOther="Please mention gold Karat";
    if(draft.typeOfLoan!=="Jewellery"&&!draft.goldWeight) e.goldWeight="Gold weight is required";
    if(draft.typeOfLoan==="Jewellery"&&!draft.jewelryGoldWeight) e.jewelryGoldWeight="Gold weight in jewellery is required";
    else if(draft.typeOfLoan==="Jewellery"&&draft.jewelryGoldWeight+draft.jewelryStoneWeight>5000) e.jewelryGoldWeight="Total gold weight cannot exceed 5 kg (5000 g)";
    else if(draft.typeOfLoan==="Jewellery"&&draft.jewelryGoldWeight+draft.jewelryStoneWeight<=0) e.jewelryGoldWeight="Please enter the total gold weight for jewellery";
    if(!draft.collateralPropertyMarketValue) e.collateralPropertyMarketValue="Collateral property market value is required";
    else if(draft.collateralPropertyMarketValue>1000000000) e.collateralPropertyMarketValue="Gold market value cannot exceed ₹1,00,00,00,000";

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
    set, errors, shellProps, touch,
  } = useLoanApplicationForm<GoldLoanApplication, FormData>({
    form, setForm, computeErrors,
    submit: async () => {
        const app = {
          product:"goldLoan" as const,
          fullName:form.fullName, mobile:form.mobile, email:form.email,
            dob:new Date(form.dob).toISOString(), panNumber:form.panNumber.toUpperCase(),
            state:form.state, city:form.city, pincode:form.pincode,
            residenceStatus:form.residenceStatus===OTHER_OPTION?OTHER_OPTION:form.residenceStatus,
            residenceStatusOther:form.residenceStatus===OTHER_OPTION?(form.residenceStatusOther.trim()||undefined):undefined,
            typeOfLoan:form.typeOfLoan===OTHER_OPTION?OTHER_OPTION:form.typeOfLoan,
            typeOfLoanOther:form.typeOfLoan===OTHER_OPTION?(form.typeOfLoanOther.trim()||undefined):undefined,
            goldCarats:form.goldCarats===OTHER_OPTION?OTHER_OPTION:form.goldCarats,
            goldCaratsOther:form.goldCarats===OTHER_OPTION?(form.goldCaratsOther.trim()||undefined):undefined,
            goldWeight:form.typeOfLoan==="Jewellery"?form.jewelryGoldWeight:form.goldWeight,
            jewelryGoldWeight:form.typeOfLoan==="Jewellery"?form.jewelryGoldWeight:undefined,
            jewelryStoneWeight:form.typeOfLoan==="Jewellery"?form.jewelryStoneWeight:undefined,
            jewelryOtherMaterials:form.typeOfLoan==="Jewellery"&&form.jewelryOtherMaterials.length>0?form.jewelryOtherMaterials:undefined,
            collateralPropertyMarketValue:form.collateralPropertyMarketValue,
            ...employmentPayload(form),
            loanAmount:form.loanAmount,
            loanTenure:form.loanTenureYears===MORE_THAN_TENURE_OPTION?form.loanTenureYearsCustom:form.loanTenureYears,
            existingEMI:parseInt(form.existingEMI)||0, existingLoanAmount:parseInt(form.existingLoanAmount)||0,
            existingBanks:stripOther(form.existingBanks), otherBankList:form.existingBanksOther,
            existingLoanTypes:stripOther(form.existingLoanTypes), otherLoanList:form.existingLoanTypesOther,
          };
          const res = await applyGoldLoan(app);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Gold Loan"
      headline="Unlock the best Gold Loan offers suitable for your needs from 43+ lenders"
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
            id="loanTenureYears" label="Required Loan Tenure"
            value={form.loanTenureYears} onChange={v=>set("loanTenureYears",v)}
            customValue={form.loanTenureYearsCustom} onCustomChange={v=>set("loanTenureYearsCustom",v)}
            options={masters.goldLoanTenureYears} maxYears={GOLD_LOAN_MAX_TENURE_YEARS} err={errors.loanTenureYears} customErr={errors.loanTenureYearsCustom}
          />
          <SelectWithOther
            id="typeOfLoan" label="Gold Form" required
            value={form.typeOfLoan} onChange={setTypeOfLoan}
            options={masters.goldLoanTypes} err={errors.typeOfLoan}
            otherId="typeOfLoanOther" otherLabel="Mention Type of Loan"
            otherValue={form.typeOfLoanOther} onOtherChange={v=>set("typeOfLoanOther",v)}
            otherPlaceholder="Enter type of loan" otherErr={errors.typeOfLoanOther}
          />
          <SelectWithOther
            id="goldCarats" label="Gold Karat" required
            value={form.goldCarats} onChange={setGoldCarats}
            options={goldCaratsOptions} placeholder={form.typeOfLoan?"Select":"Select type of loan first"}
            disabled={!form.typeOfLoan} err={errors.goldCarats}
            otherId="goldCaratsOther" otherLabel="Mention Gold Karat"
            otherValue={form.goldCaratsOther} onOtherChange={v=>set("goldCaratsOther",v)}
            otherPlaceholder="Enter gold Karat" otherErr={errors.goldCaratsOther}
          />
          {form.typeOfLoan!=="Jewellery"&&(
            <div id="goldWeight"><FieldLabel label="Gold Weight (Approx)" required/>
              <TextField type="number" value={form.goldWeight===0?"":String(form.goldWeight)}
                onChange={v=>set("goldWeight",Math.max(0,parseFloat(v)||0))} placeholder="e.g. 20 (In Grams)" err={errors.goldWeight}/>
            </div>
          )}
          {form.typeOfLoan==="Jewellery"&&(<>
            <div className="md:col-span-2">
              <h3 className="text-sm font-bold mt-2" style={{color:C.dark}}>Total Weight of Jewellery (In Grams)</h3>
            </div>
            <div id="jewelryGoldWeight"><FieldLabel label="Gold Weight in Jewellery" required/>
              <TextField type="number" value={form.jewelryGoldWeight===0?"":String(form.jewelryGoldWeight)}
                onChange={v=>set("jewelryGoldWeight",Math.max(0,parseFloat(v)||0))} placeholder="e.g. 25" err={errors.jewelryGoldWeight}/>
            </div>
            <div id="jewelryStoneWeight"><FieldLabel label="Stone Weight in Jewellery"/>
              <TextField type="number" value={form.jewelryStoneWeight===0?"":String(form.jewelryStoneWeight)}
                onChange={v=>set("jewelryStoneWeight",Math.max(0,parseFloat(v)||0))} placeholder="e.g. 2 (Enter 0 If None)"/>
            </div>
            <div className="md:col-span-2" id="jewelryOtherMaterials">
              <FieldLabel label="Other Material Weight in Jewellery"/>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3 items-start">
                <TextField value={form.jewelryOtherMaterialName}
                  onChange={v=>set("jewelryOtherMaterialName",v)} placeholder="Material Name e.g. Diamond"/>
                <TextField type="number" value={form.jewelryOtherMaterialWeight===0?"":String(form.jewelryOtherMaterialWeight)}
                  onChange={v=>set("jewelryOtherMaterialWeight",Math.max(0,parseFloat(v)||0))} placeholder="Weight In Grams e.g. 2"/>
                <button type="button" onClick={addJewelryOtherMaterial}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-white shrink-0 transition-all hover:opacity-90 w-full md:w-auto"
                  style={{background:C.teal}}>
                  Add
                </button>
              </div>
              {form.jewelryOtherMaterials.length>0 && (
                <ul className="mt-3 space-y-1.5">
                  {form.jewelryOtherMaterials.map((m,i)=>(
                    <li key={`${m.name}-${i}`} className="flex items-center justify-between px-3 py-2 rounded-lg text-sm"
                      style={{background:`${C.teal14}`,border:`1px solid ${C.teal22}`}}>
                      <span style={{color:C.dark}}>{i+1}. {m.name} — {m.weight} g</span>
                      <button type="button" onClick={()=>removeJewelryOtherMaterial(i)}
                        className="text-xs font-semibold ml-3 shrink-0 hover:underline" style={{color:FORM.error}}>
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>)}
          <div id="collateralPropertyMarketValue"><FieldLabel label="Current Gold Market Value (Approx)" required/>
            <AmountField value={form.collateralPropertyMarketValue===0?"":String(form.collateralPropertyMarketValue)} onChange={v=>set("collateralPropertyMarketValue",parseInt(v)||0)} placeholder="Enter Amount In INR" err={errors.collateralPropertyMarketValue}/>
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
          datePickerPortalId="goldloan-business-established-datepicker-portal"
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
