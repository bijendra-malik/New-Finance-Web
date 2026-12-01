import { buildSuccessSections, collateralPropertySection } from "../../../../../components/form/successSections";
import type { WorkingCapitalApplication } from "../../../../../api/loanApplications/WorkingCapital";

export const buildProductSections = (app: WorkingCapitalApplication) =>
  buildSuccessSections(app, {
    productSection: collateralPropertySection(app),

  });
