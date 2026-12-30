import { OTHER_OPTION } from "../../../../../constants/masters";
import type { EmploymentFormValues } from "../../../../../components/form/employmentForm";
import {
  EMAIL_REGEX,
  MOBILE_REGEX,
  NAME_REGEX,
  PAN_REGEX,
  PINCODE_REGEX,
} from "../../../../../utils/validation";
import type { BaseFormState } from "../../shared/baseFormState";

export interface EducationFields {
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

export type EducationLoanFormData = BaseFormState & EmploymentFormValues & EducationFields;

export type EducationLoanFormErrors = Partial<Record<keyof EducationLoanFormData, string>>;

export const initialEducationFields = (): EducationFields => ({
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
});

export const validateEducationLoan = (
  draft: EducationLoanFormData,
  errors: EducationLoanFormErrors,
): void => {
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
  else if (!EMAIL_REGEX.test(draft.email)) errors.email = "Enter valid email";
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
  else if (!PINCODE_REGEX.test(draft.pincode)) errors.pincode = "Enter valid 6-digit pincode";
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
  else if (!EMAIL_REGEX.test(draft.parentEmail)) errors.parentEmail = "Enter valid email";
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
  else if (!PINCODE_REGEX.test(draft.parentPincode)) errors.parentPincode = "Enter valid 6-digit pincode";
  if (!draft.parentResidenceStatus) errors.parentResidenceStatus = "Residence status is required";
  else if (draft.parentResidenceStatus === OTHER_OPTION && !draft.parentResidenceStatusOther.trim())
    errors.parentResidenceStatusOther = "Please mention residence status type";
};
