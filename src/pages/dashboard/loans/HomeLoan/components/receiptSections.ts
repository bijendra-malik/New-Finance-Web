import { formatNumber } from "../../../../../utils/formatters";
import { buildSuccessSections, resolveOther } from "../../../../../components/form/successSections";
import type { HomeLoanApplication } from "../../../../../api/loanApplications/HomeLoan";

export const buildProductSections = (app: HomeLoanApplication) =>
  buildSuccessSections(app, {
    productSection: {
      title: "Property Details",
      rows: [
        { label: "Property Type", value: resolveOther(app.buyingPropertyType, app.buyingPropertyTypeOther) },
        { label: "Property Age", value: app.buyingPropertyAge ? `${formatNumber(app.buyingPropertyAge)} years` : undefined },
        { label: "Location", value: [app.buyingPropertyCity, app.buyingPropertyState].filter(Boolean).join(", ") || undefined },
        { label: "Pincode", value: app.buyingPropertyPincode },
      ],
    },

  });
