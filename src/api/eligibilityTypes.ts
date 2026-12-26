/** Mobile and email that a visitor verifies before using an eligibility calculator. */
export interface EligibilityContact {
  mobile: string;
  email: string;
  fullName?: string;
  dob?: string;
}
