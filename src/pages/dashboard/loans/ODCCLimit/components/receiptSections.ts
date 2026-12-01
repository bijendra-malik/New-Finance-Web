import { buildSuccessSections, collateralPropertySection } from "../../../../../components/form/successSections";
import type { ODCCLimitApplication } from "../../../../../api/loanApplications/ODCCLimit";

export const buildProductSections = (app: ODCCLimitApplication) =>
  buildSuccessSections(app, {
    amountLabel: "Limit Amount",
    productSection: collateralPropertySection(app),

  });
