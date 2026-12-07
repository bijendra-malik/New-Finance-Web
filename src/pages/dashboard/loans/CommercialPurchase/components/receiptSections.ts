import { formatINR, formatNumber } from "../../../../../utils/formatters";
import { buildSuccessSections, resolveOther } from "../../../../../components/form/successSections";
import type { CommercialPurchaseApplication } from "../../../../../api/loanApplications/CommercialPurchase";

export const buildProductSections = (app: CommercialPurchaseApplication) =>
  buildSuccessSections(app, {
    productSection: {
      title: "Property Details",
      rows: [
        { label: "Property Type", value: resolveOther(app.buyingPropertyType, app.buyingPropertyTypeOther) },
        { label: "Market Value", value: app.buyingPropertyMarketValue ? formatINR(app.buyingPropertyMarketValue) : undefined },
        { label: "Property Age", value: app.buyingPropertyAge ? `${formatNumber(app.buyingPropertyAge)} years` : undefined },
        { label: "Location", value: [app.buyingPropertyCity, app.buyingPropertyState].filter(Boolean).join(", ") || undefined },
        { label: "Pincode", value: app.buyingPropertyPincode },
      ],
    },

  });
