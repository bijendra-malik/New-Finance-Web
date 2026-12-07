import { formatINR, formatNumber } from "../../../../../utils/formatters";
import { buildSuccessSections } from "../../../../../components/form/successSections";
import type { LoanAgainstShareApplication } from "../../../../../api/loanApplications/LoanAgainstShare";

export const buildProductSections = (app: LoanAgainstShareApplication) =>
  buildSuccessSections(app, {
    incomeLabel: "Monthly Net Income",
    existingEmiLabel: "Total Existing Monthly EMI",
    productSection: {
      title: "Share Portfolio Details",
      rows: [
        { label: "Share Company", value: app.shareCompanyName },
        { label: "Value of One Share", value: app.valueOfOneShare ? formatINR(app.valueOfOneShare) : undefined },
        { label: "Quantity", value: app.quantityOfShare ? formatNumber(app.quantityOfShare) : undefined },
        { label: "Total Portfolio Value", value: app.totalShareValue ? formatINR(app.totalShareValue) : undefined },
      ],
    },

  });
