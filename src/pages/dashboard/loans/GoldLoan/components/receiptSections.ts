import { formatINR, formatNumber } from "../../../../../utils/formatters";
import { buildSuccessSections, resolveOther } from "../../../../../components/form/successSections";
import type { GoldLoanApplication } from "../../../../../api/loanApplications/GoldLoan";

export const buildProductSections = (app: GoldLoanApplication) =>
  buildSuccessSections(app, {
    productSection: {
      title: "Gold Details",
      rows: [
        { label: "Type of Loan", value: resolveOther(app.typeOfLoan, app.typeOfLoanOther) },
        { label: "Gold Purity (Karat)", value: resolveOther(app.goldCarats, app.goldCaratsOther) },
        { label: "Gold Weight", value: app.goldWeight ? `${formatNumber(app.goldWeight)} g` : undefined },
        { label: "Stone Weight", value: app.typeOfLoan === "Jewellery" && app.jewelryStoneWeight ? `${formatNumber(app.jewelryStoneWeight)} g` : undefined },
        { label: "Other Materials", value: app.typeOfLoan === "Jewellery" && app.jewelryOtherMaterials?.length
          ? app.jewelryOtherMaterials.map(m => `${m.name}: ${formatNumber(m.weight)} g`).join(", ")
          : undefined },
        { label: "Market Value", value: app.collateralPropertyMarketValue ? formatINR(app.collateralPropertyMarketValue) : undefined },
      ],
    },

  });
