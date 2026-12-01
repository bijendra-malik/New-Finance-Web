import { buildSuccessSections, collateralPropertySection } from "../../../../../components/form/successSections";
import type { LoanAgainstPropertyApplication } from "../../../../../api/loanApplications/LoanAgainstProperty";

export const buildProductSections = (app: LoanAgainstPropertyApplication) =>
  buildSuccessSections(app, {
    productSection: collateralPropertySection(app),

  });
