import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { THEME as C } from "../../../../../constants/theme";
import { FORM } from "../../../../../constants/formStyles";
import {
  EDUCATION_LOAN_MAX_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
  MULTIPLE_TRANSACTION_BANKS,
  MORE_THAN_TENURE_OPTION,
  OTHER_OPTION,
  SALARIED,
  SELF_EMPLOYED_BUSINESS,
  SELF_EMPLOYED_PROFESSIONAL,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import type { EmploymentFormValues } from "../../../../../components/form/employmentForm";
import {
  DateOfBirthPicker,
  FieldError,
  FieldLabel,
  FormCard,
  PincodeInputField,
  SelectField,
  SelectWithOther,
  TextField,
} from "../../../../../components/form/FormControls";
import { amountInWords, formatPAN } from "../../../../../utils/formatters";
import { MOBILE_REGEX, NAME_REGEX, PAN_REGEX, stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyEducationLoan } from "../../../../../api/loanApplications";
import type { EducationLoanApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's EducationLoan document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { EducationLoanApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: EducationLoanApplication) => void;
}

interface EducationFields {
  parentRelationship: string;
  parentRelationshipOther: string;
  parentFullName: string;
  parentMobile: string;
  parentEmail: string;
  parentDob: string;
  parentPanNumber: string;
  parentState: string;
  parentCity: string;
  parentPincode: string;
  parentResidenceStatus: string;
  parentResidenceStatusOther: string;
  educationCountry: string;
  educationCountryOther: string;
  fieldOfStudy: string;
  fieldOfStudyOther: string;
  courseName: string;
  university: string;
  instituteName: string;
  enrollmentStatus: string;
  enrollmentStatusOther: string;
  courseDuration: string;
  educationCost: string;
}

type FormData = BaseFormState & EmploymentFormValues & EducationFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    parentRelationship: "",
    parentRelationshipOther: "",
    parentFullName: "",
    parentMobile: "",
    parentEmail: "",
    parentDob: "",
    parentPanNumber: "",
    parentState: "",
    parentCity: "",
    parentPincode: "",
    parentResidenceStatus: "",
    parentResidenceStatusOther: "",
    educationCountry: "",
    educationCountryOther: "",
    fieldOfStudy: "",
    fieldOfStudyOther: "",
    courseName: "",
    university: "",
    instituteName: "",
    enrollmentStatus: "",
    enrollmentStatusOther: "",
    courseDuration: "",
    educationCost: "",
  }));

  const parentCityOptions = useMemo(() => loadCities(form.parentState), [form.parentState, loadCities]);

  const {
    set, errors, shellProps, mergeForm, setEmploymentType, onPincodeResolved,
  } = useProductFormState<EducationLoanApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.education,
    maxTenureYears: EDUCATION_LOAN_MAX_TENURE_YEARS,
    sections: ["residence", "business", "parent"],
    loadCities,
    banks: masters.banks,
    includeBusinessLocation: true,
    personalValidation: false,
    validateProduct: (draft, errors) => {
      if (!draft.educationCountry) errors.educationCountry = "Country for education is required";
      else if (draft.educationCountry === OTHER_OPTION && !draft.educationCountryOther.trim())
        errors.educationCountryOther = "Please mention country";
      if (!draft.fieldOfStudy) errors.fieldOfStudy = "Field of study is required";
      else if (draft.fieldOfStudy === OTHER_OPTION && !draft.fieldOfStudyOther.trim())
        errors.fieldOfStudyOther = "Please mention field of study";
      if (!draft.courseName.trim()) errors.courseName = "Course name is required";
      if (!draft.university.trim()) errors.university = "University is required";
      if (!draft.instituteName.trim()) errors.instituteName = "Institute name is required";
      if (!draft.enrollmentStatus) errors.enrollmentStatus = "Enrollment status is required";
      else if (draft.enrollmentStatus === OTHER_OPTION && !draft.enrollmentStatusOther.trim())
        errors.enrollmentStatusOther = "Please mention enrollment status";
      if (!draft.courseDuration.trim()) errors.courseDuration = "Course duration is required";
      else if (parseInt(draft.courseDuration) <= 0) errors.courseDuration = "Enter a valid duration in years";
      if (!draft.educationCost.trim()) errors.educationCost = "Education cost is required";
      else if (parseFloat(draft.educationCost) <= 0) errors.educationCost = "Enter a valid course cost";

      // ── Student ──
      if (!draft.fullName.trim()) errors.fullName = "Name is required";
      else if (!NAME_REGEX.test(draft.fullName.trim()))
        errors.fullName = "Name must be at least 2 characters and contain only letters, spaces, dots or hyphens";
      if (!draft.mobile.trim()) errors.mobile = "Mobile is required";
      else if (!MOBILE_REGEX.test(draft.mobile)) errors.mobile = "Enter a valid 10-digit mobile number";
      if (!draft.email.trim()) errors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) errors.email = "Enter valid email";
      if (!draft.dob) errors.dob = "Date of birth is required";
      else {
        const dobDate = new Date(draft.dob + "T00:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (dobDate > today) errors.dob = "Date of birth cannot be in the future";
        else {
          const ageCeiling = new Date(today.getFullYear() - 70, today.getMonth(), today.getDate());
          if (dobDate < ageCeiling) errors.dob = "Maximum application age is 70 years for this loan";
        }
      }
      if (draft.panNumber.trim() && !PAN_REGEX.test(draft.panNumber.toUpperCase()))
        errors.panNumber = "Invalid PAN format";
      if (!draft.state) errors.state = "State is required";
      if (!draft.city) errors.city = "City is required";
      if (!draft.pincode) errors.pincode = "Pincode is required";
      else if (!/^[1-9]\d{5}$/.test(draft.pincode)) errors.pincode = "Enter valid 6-digit pincode";
      if (!draft.residenceStatus) errors.residenceStatus = "Residence status is required";
      else if (draft.residenceStatus === OTHER_OPTION && !draft.residenceStatusOther.trim())
        errors.residenceStatusOther = "Please mention residence status type";

      // ── Parent / Co-applicant ──
      if (!draft.parentRelationship) errors.parentRelationship = "Relationship with applicant is required";
      else if (draft.parentRelationship === OTHER_OPTION && !draft.parentRelationshipOther.trim())
        errors.parentRelationshipOther = "Please mention relationship";
      if (!draft.parentFullName.trim()) errors.parentFullName = "Name is required";
      if (!draft.parentMobile.trim()) errors.parentMobile = "Mobile is required";
      else if (!MOBILE_REGEX.test(draft.parentMobile)) errors.parentMobile = "Enter valid 10-digit number";
      if (!draft.parentEmail.trim()) errors.parentEmail = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.parentEmail)) errors.parentEmail = "Enter valid email";
      if (!draft.parentDob) errors.parentDob = "Date of birth is required";
      else {
        const dobDate = new Date(draft.parentDob + "T00:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (dobDate > today) errors.parentDob = "Date of birth cannot be in the future";
        else {
          const minAgeDate = new Date(today.getFullYear() - 21, today.getMonth(), today.getDate());
          const ageCeiling = new Date(today.getFullYear() - 70, today.getMonth(), today.getDate());
          if (dobDate < ageCeiling) errors.parentDob = "Maximum application age is 70 years for this loan";
          if (dobDate > minAgeDate) errors.parentDob = "Must be at least 21 years old";
        }
      }
      if (!draft.parentPanNumber.trim()) errors.parentPanNumber = "PAN is required";
      else if (!PAN_REGEX.test(draft.parentPanNumber.toUpperCase()))
        errors.parentPanNumber = "Invalid PAN format";
      if (!draft.parentState) errors.parentState = "State is required";
      if (!draft.parentCity) errors.parentCity = "City is required";
      if (!draft.parentPincode) errors.parentPincode = "Pincode is required";
      else if (!/^[1-9]\d{5}$/.test(draft.parentPincode)) errors.parentPincode = "Enter valid 6-digit pincode";
      if (!draft.parentResidenceStatus) errors.parentResidenceStatus = "Residence status is required";
      else if (draft.parentResidenceStatus === OTHER_OPTION && !draft.parentResidenceStatusOther.trim())
        errors.parentResidenceStatusOther = "Please mention residence status type";
    },
    submit: async () => {
      const app = {
        product: "educationLoan" as const,
        employmentType: form.employmentType,
        fullName: form.fullName,
        mobile: form.mobile,
        email: form.email,
        dob: new Date(form.dob).toISOString(),
        panNumber: form.panNumber.trim() ? form.panNumber.toUpperCase() : undefined,
        state: form.state,
        city: form.city,
        pincode: form.pincode,
        residenceStatus: form.residenceStatus === OTHER_OPTION ? OTHER_OPTION : form.residenceStatus,
        residenceStatusOther:
          form.residenceStatus === OTHER_OPTION ? form.residenceStatusOther.trim() || undefined : undefined,
        parentRelationship: form.parentRelationship === OTHER_OPTION ? OTHER_OPTION : form.parentRelationship,
        parentRelationshipOther:
          form.parentRelationship === OTHER_OPTION ? form.parentRelationshipOther.trim() || undefined : undefined,
        parentFullName: form.parentFullName,
        parentMobile: form.parentMobile,
        parentEmail: form.parentEmail,
        parentDob: new Date(form.parentDob).toISOString(),
        parentPanNumber: form.parentPanNumber.toUpperCase(),
        parentState: form.parentState,
        parentCity: form.parentCity,
        parentPincode: form.parentPincode,
        parentResidenceStatus:
          form.parentResidenceStatus === OTHER_OPTION ? OTHER_OPTION : form.parentResidenceStatus,
        parentResidenceStatusOther:
          form.parentResidenceStatus === OTHER_OPTION
            ? form.parentResidenceStatusOther.trim() || undefined
            : undefined,
        educationCountry: form.educationCountry === OTHER_OPTION ? OTHER_OPTION : form.educationCountry,
        educationCountryOther:
          form.educationCountry === OTHER_OPTION ? form.educationCountryOther.trim() || undefined : undefined,
        fieldOfStudy: form.fieldOfStudy === OTHER_OPTION ? OTHER_OPTION : form.fieldOfStudy,
        fieldOfStudyOther:
          form.fieldOfStudy === OTHER_OPTION ? form.fieldOfStudyOther.trim() || undefined : undefined,
        courseName: form.courseName,
        university: form.university,
        instituteName: form.instituteName,
        enrollmentStatus: form.enrollmentStatus === OTHER_OPTION ? OTHER_OPTION : form.enrollmentStatus,
        enrollmentStatusOther:
          form.enrollmentStatus === OTHER_OPTION ? form.enrollmentStatusOther.trim() || undefined : undefined,
        courseDuration: parseInt(form.courseDuration) || 0,
        educationCost: parseFloat(form.educationCost) || 0,
        companyName: form.employmentType === SALARIED ? form.companyName : undefined,
        companyType: form.employmentType === SALARIED
          ? (form.companyType === OTHER_OPTION ? OTHER_OPTION : form.companyType)
          : undefined,
        companyTypeOther:
          form.employmentType === SALARIED && form.companyType === OTHER_OPTION
            ? (form.companyTypeOther.trim() || undefined)
            : undefined,
        monthlySalary: form.employmentType === SALARIED ? form.monthlyNetSalary : undefined,
        salaryReceivedAs: form.employmentType === SALARIED ? form.salaryReceivedAs : undefined,
        salaryBankName: form.employmentType === SALARIED && form.salaryReceivedAs !== "Cash"
          ? (form.salaryBankName === OTHER_OPTION ? OTHER_OPTION : form.salaryBankName)
          : undefined,
        salaryBankOther:
          form.employmentType === SALARIED && form.salaryReceivedAs !== "Cash" && form.salaryBankName === OTHER_OPTION
            ? (form.salaryBankNameOther.trim() || undefined)
            : undefined,
        businessName: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.businessName : undefined,
        businessType: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.businessType === OTHER_OPTION ? OTHER_OPTION : form.businessType)
          : undefined,
        businessTypeOther:
          form.employmentType === SELF_EMPLOYED_BUSINESS && form.businessType === OTHER_OPTION
            ? (form.businessTypeOther.trim() || undefined)
            : undefined,
        gstNumber: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.gstNumber.trim() ? form.gstNumber.toUpperCase() : undefined)
          : undefined,
        companyPanNumber: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? form.companyPanNumber.toUpperCase()
          : undefined,
        natureOfBusiness: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.natureOfBusiness === OTHER_OPTION ? OTHER_OPTION : form.natureOfBusiness)
          : undefined,
        natureOfBusinessOther:
          form.employmentType === SELF_EMPLOYED_BUSINESS && form.natureOfBusiness === OTHER_OPTION
            ? (form.natureOfBusinessOther.trim() || undefined)
            : undefined,
        industryType: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.industryType === OTHER_OPTION ? OTHER_OPTION : form.industryType)
          : undefined,
        industryTypeOther:
          form.employmentType === SELF_EMPLOYED_BUSINESS && form.industryType === OTHER_OPTION
            ? (form.industryTypeOther.trim() || undefined)
            : undefined,
        subIndustry: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.subIndustry.trim() || undefined)
          : undefined,
        businessEstablishedDate:
          form.employmentType === SELF_EMPLOYED_BUSINESS && form.businessEstablishedDate
            ? new Date(form.businessEstablishedDate).toISOString()
            : undefined,
        transactionBankName: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.transactionBankName === OTHER_OPTION
            ? OTHER_OPTION
            : form.transactionBankName === MULTIPLE_TRANSACTION_BANKS
              ? (form.transactionBanks.length > 0 ? form.transactionBanks.join(", ") : MULTIPLE_TRANSACTION_BANKS)
              : form.transactionBankName || undefined)
          : undefined,
        transactionBankOther:
          form.employmentType === SELF_EMPLOYED_BUSINESS && form.transactionBankName === OTHER_OPTION
            ? (form.transactionBankNameOther.trim() || undefined)
            : undefined,
        transactionBanks:
          form.employmentType === SELF_EMPLOYED_BUSINESS
          && form.transactionBankName === MULTIPLE_TRANSACTION_BANKS
            ? form.transactionBanks
            : undefined,
        lastYearTurnover: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.lastYearTurnover : undefined,
        last2YearsTurnover: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.last2YearsTurnover : undefined,
        lastYearNetIncome: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.lastYearNetIncome : undefined,
        last2YearsNetIncome: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.last2YearsNetIncome : undefined,
        profession: form.employmentType === SELF_EMPLOYED_PROFESSIONAL
          ? (form.profession === OTHER_OPTION ? OTHER_OPTION : form.profession)
          : undefined,
        professionOther:
          form.employmentType === SELF_EMPLOYED_PROFESSIONAL && form.profession === OTHER_OPTION
            ? (form.professionOther.trim() || undefined)
            : undefined,
        currentYearTurnover: form.employmentType === SELF_EMPLOYED_PROFESSIONAL ? form.currentYearTurnover : undefined,
        priorYearTurnover: form.employmentType === SELF_EMPLOYED_PROFESSIONAL ? form.priorYearTurnover : undefined,
        currentYearNetIncome: form.employmentType === SELF_EMPLOYED_PROFESSIONAL ? form.currentYearNetIncome : undefined,
        previousYearNetIncome:
          form.employmentType === SELF_EMPLOYED_PROFESSIONAL ? form.previousYearNetIncome : undefined,
        businessState:
          form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL
            ? form.businessState
            : undefined,
        businessCity:
          form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL
            ? form.businessCity
            : undefined,
        businessPincode:
          form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL
            ? form.businessPincode
            : undefined,
        businessPlaceStatus:
          form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL
            ? (form.businessPlaceStatus === OTHER_OPTION ? OTHER_OPTION : form.businessPlaceStatus)
            : undefined,
        businessPlaceStatusOther:
          (form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL)
          && form.businessPlaceStatus === OTHER_OPTION
            ? (form.businessPlaceStatusOther.trim() || undefined)
            : undefined,
        loanAmount: form.loanAmount,
        loanTenure: form.loanTenureYears === MORE_THAN_TENURE_OPTION ? form.loanTenureYearsCustom : form.loanTenureYears,
        existingEMI: parseInt(form.existingEMI) || 0,
        existingLoanAmount: parseInt(form.existingLoanAmount) || 0,
        existingBanks: stripOther(form.existingBanks),
        otherBankList: form.existingBanksOther,
        existingLoanTypes: stripOther(form.existingLoanTypes),
        otherLoanList: form.existingLoanTypesOther,
      };
      const res = await applyEducationLoan(app);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Education Loan"
      headline="Unlock the best Education Loan offers suitable for your needs from 43+ lenders"
      buildSections={buildProductSections}
      {...shellProps}
    >
      <ProductFormLayout
        form={form}
        errors={errors}
        set={set}
        masters={masters}
        loadCities={loadCities}
        onPincodeResolved={onPincodeResolved}
        onEmploymentTypeChange={setEmploymentType}
        onClearTransactionBanks={() => setForm((previous) => ({ ...previous, transactionBanks: [] }))}
        transactionBankOptions={[]}
        addTransactionBank={() => undefined}
        removeTransactionBank={() => undefined}
        mergeForm={mergeForm}
        tenure={{
          options: masters.educationLoanTenureYears,
          maxYears: EDUCATION_LOAN_MAX_TENURE_YEARS,
        }}
        requirements={{
          subtitle: "Tell us about the course you're financing",
          after: (
            <>
              <SelectWithOther
                id="educationCountry"
                label="Country for Education"
                required
                value={form.educationCountry}
                onChange={(value) => {
                  set("educationCountry", value);
                  if (value !== OTHER_OPTION) set("educationCountryOther", "");
                }}
                options={masters.educationCountries}
                err={errors.educationCountry}
                otherId="educationCountryOther"
                otherLabel="Mention Country"
                otherValue={form.educationCountryOther}
                onOtherChange={(value) => set("educationCountryOther", value)}
                otherPlaceholder="Enter country"
                otherErr={errors.educationCountryOther}
              />
              <SelectWithOther
                id="fieldOfStudy"
                label="Field of Study"
                required
                value={form.fieldOfStudy}
                onChange={(value) => {
                  set("fieldOfStudy", value);
                  if (value !== OTHER_OPTION) set("fieldOfStudyOther", "");
                }}
                options={masters.fieldOfStudy}
                err={errors.fieldOfStudy}
                otherId="fieldOfStudyOther"
                otherLabel="Mention Field of Study"
                otherValue={form.fieldOfStudyOther}
                onOtherChange={(value) => set("fieldOfStudyOther", value)}
                otherPlaceholder="Enter field of study"
                otherErr={errors.fieldOfStudyOther}
              />
              <div id="courseName">
                <FieldLabel label="Course Name" required />
                <TextField
                  value={form.courseName}
                  onChange={(value) => set("courseName", value)}
                  placeholder="e.g. B.Tech Computer Science"
                  err={errors.courseName}
                />
              </div>
              <div id="university">
                <FieldLabel label="University" required />
                <TextField
                  value={form.university}
                  onChange={(value) => set("university", value)}
                  placeholder="Enter University Name"
                  err={errors.university}
                />
              </div>
              <div id="instituteName">
                <FieldLabel label="Institute Name" required />
                <TextField
                  value={form.instituteName}
                  onChange={(value) => set("instituteName", value)}
                  placeholder="Enter Institute Name"
                  err={errors.instituteName}
                />
              </div>
              <div id="enrollmentStatus">
                <FieldLabel label="Enrollment Status" required />
                <SelectField
                  value={form.enrollmentStatus}
                  onChange={(value) => {
                    set("enrollmentStatus", value);
                    if (value !== OTHER_OPTION) set("enrollmentStatusOther", "");
                  }}
                  options={masters.enrollmentStatuses}
                  placeholder="Select"
                  err={errors.enrollmentStatus}
                />
                {form.enrollmentStatus === OTHER_OPTION && (
                  <div className="mt-3" id="enrollmentStatusOther">
                    <FieldLabel label="Mention Enrollment Status" required />
                    <TextField
                      value={form.enrollmentStatusOther}
                      onChange={(value) => set("enrollmentStatusOther", value)}
                      placeholder="Enter Enrollment Status"
                      err={errors.enrollmentStatusOther}
                    />
                  </div>
                )}
              </div>
              <div id="courseDuration">
                <FieldLabel label="Course Duration" required />
                <TextField
                  type="number"
                  value={form.courseDuration}
                  onChange={(value) => set("courseDuration", value.replace(/\D/g, ""))}
                  placeholder="In Years"
                  err={errors.courseDuration}
                />
              </div>
              <div id="educationCost">
                <FieldLabel label="Education Cost" required />
                <TextField
                  type="number"
                  value={form.educationCost}
                  onChange={(value) => set("educationCost", value.replace(/[^0-9.]/g, ""))}
                  placeholder="Fees/Cost Of Entire Course In Lakhs"
                  err={errors.educationCost}
                />
                {!errors.educationCost && Number(form.educationCost) > 0 && (
                  <p className="mt-1 text-[11px] leading-4 text-slate-400">
                    {amountInWords(Number(form.educationCost) * 100000)}
                  </p>
                )}
              </div>
            </>
          ),
        }}
        income={{
          mode: "section",
          title: "Income Details (Self/Father/Mother)",
          subtitle: "Tell us about the co-applicant's employment",
          employmentTypeOptions: masters.homeEmploymentTypes,
          datePickerPortalId: "educationloan-business-established-datepicker-portal",
        }}
        personal={{
          fullNamePlaceholder: "As per Aadhaar Card",
          dobLabel: "Date of Birth (as per aadhar card)",
          panLabel: "PAN Number (if any)",
          panRequired: false,
        }}
        extra={
          <FormCard title="Personal Details (Parent)" subtitle="Co-applicant details as per official documents">
            <div className={FORM.grid}>
              <SelectWithOther
                id="parentRelationship"
                label="Relationship with the Applicant"
                required
                value={form.parentRelationship}
                onChange={(value) => {
                  set("parentRelationship", value);
                  if (value !== OTHER_OPTION) set("parentRelationshipOther", "");
                }}
                options={masters.parentRelationships}
                err={errors.parentRelationship}
                otherId="parentRelationshipOther"
                otherLabel="Mention Relationship"
                otherValue={form.parentRelationshipOther}
                onOtherChange={(value) => set("parentRelationshipOther", value)}
                otherPlaceholder="Enter relationship"
                otherErr={errors.parentRelationshipOther}
              />
              <div id="parentFullName">
                <FieldLabel label="Full Name" required />
                <TextField
                  value={form.parentFullName}
                  onChange={(value) => set("parentFullName", value)}
                  placeholder="As Per PAN Card"
                  err={errors.parentFullName}
                />
              </div>
              <div id="parentMobile">
                <FieldLabel label="Mobile Number" required />
                <div
                  className="flex items-center rounded-xl overflow-hidden"
                  style={{
                    border: `1.5px solid ${errors.parentMobile ? FORM.error : FORM.fieldBorder}`,
                    background: FORM.fieldBg,
                  }}
                >
                  <span
                    className="px-3 py-2.5 text-sm font-semibold shrink-0 border-r"
                    style={{ color: C.dark, borderColor: FORM.fieldBorder }}
                  >
                    🇮🇳 +91
                  </span>
                  <input
                    type="tel"
                    value={form.parentMobile}
                    maxLength={10}
                    placeholder="10-Digit Number"
                    onChange={(event) => set("parentMobile", event.target.value.replace(/\D/g, ""))}
                    className="w-full px-3 py-2.5 text-sm bg-transparent focus:outline-none"
                  />
                </div>
                <FieldError msg={errors.parentMobile} />
              </div>
              <div id="parentEmail">
                <FieldLabel label="Email Address" required />
                <TextField
                  type="email"
                  value={form.parentEmail}
                  onChange={(value) => set("parentEmail", value)}
                  placeholder="your@email.com"
                  err={errors.parentEmail}
                />
              </div>
              <div id="parentDob">
                <FieldLabel label="Date of Birth (as per PAN card)" required />
                <DateOfBirthPicker
                  value={form.parentDob}
                  onChange={(value) => set("parentDob", value)}
                  err={errors.parentDob}
                />
              </div>
              <div id="parentPanNumber">
                <FieldLabel label="PAN Card Number" required />
                <TextField
                  value={form.parentPanNumber}
                  onChange={(value) => set("parentPanNumber", formatPAN(value))}
                  placeholder="ABCDE1234F"
                  maxLength={10}
                  err={errors.parentPanNumber}
                  extraCls="uppercase tracking-widest"
                />
              </div>
              <PincodeInputField
                id="parentPincode"
                label="Current Residence Pincode"
                value={form.parentPincode}
                onChange={(value) => set("parentPincode", value)}
                onResolved={(result) => onPincodeResolved("parent", result)}
                err={errors.parentPincode}
              />
              <div id="parentState">
                <FieldLabel label="Current Residence State" required />
                <SelectField
                  value={form.parentState}
                  onChange={(value) => {
                    set("parentState", value);
                    set("parentCity", "");
                    loadCities(value);
                  }}
                  options={masters.states}
                  placeholder="Select"
                  err={errors.parentState}
                />
              </div>
              <div id="parentCity">
                <FieldLabel label="Current Residence City" required />
                <SelectField
                  value={form.parentCity}
                  onChange={(value) => set("parentCity", value)}
                  options={parentCityOptions}
                  placeholder={form.parentState ? "Select city" : "Select state first"}
                  disabled={!form.parentState}
                  err={errors.parentCity}
                />
              </div>
              <SelectWithOther
                id="parentResidenceStatus"
                label="Status of Current Residence"
                required
                value={form.parentResidenceStatus}
                onChange={(value) => {
                  set("parentResidenceStatus", value);
                  if (value !== OTHER_OPTION) set("parentResidenceStatusOther", "");
                }}
                options={masters.residenceStatuses}
                err={errors.parentResidenceStatus}
                otherId="parentResidenceStatusOther"
                otherLabel="Mention Status of Residence"
                otherValue={form.parentResidenceStatusOther}
                onOtherChange={(value) => set("parentResidenceStatusOther", value)}
                otherPlaceholder="Enter residence status type"
                otherErr={errors.parentResidenceStatusOther}
              />
            </div>
          </FormCard>
        }
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
