import { COUNTRY_PRODUCT_IDS } from "../../../../utilities/Constants.js";
import FormatUtils from "../../../../utilities/FormatUtils.js";

function BasePremium(props) {
  const cutOffPremium =
    props.basicPremium.id +
    (props.tax ? props.tax.id : 0) +
    (props.insurerDiscount ? props.insurerDiscount.id : 0);

  if (props.countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {
    const basicPremium = props.basicPremium.id;
    const discountedPremium = props.discountedPremium;
    // Calculate Insurer Discount in percentage
    const insurerDiscount = Math.round(
      props.insurerDiscount
        ? (props.insurerDiscount.id /
          (basicPremium + props.insurerDiscount.id)) *
        100
        : 0
    );
    // Calculate PBW (PB Website) in percentage
    const PBW = Math.round(
      ((basicPremium - discountedPremium) / basicPremium) * 100
    );

    const getOffString = () => {
      if (insurerDiscount > 0 && PBW > 0) {
        return `${insurerDiscount}% + ${PBW}% OFF`;
      } else if (insurerDiscount > 0 && PBW <= 0) {
        return `${insurerDiscount}% OFF`;
      } else if (insurerDiscount <= 0 && PBW > 0) {
        return `${PBW}% OFF`;
      }
      return "";
    };
    return {
      premium: `AED ${FormatUtils.formatNumber(cutOffPremium)}`,
      perc: getOffString(),
    };
  } else {
    const discountedPremium =
      props.discountedPremium + (props.tax ? props.tax.id : 0);
    return {
      premium: `AED ${FormatUtils.formatNumber(cutOffPremium)}`,
      perc:
        Math.round(
          parseFloat((cutOffPremium - discountedPremium) / cutOffPremium) * 100
        ) + "% OFF",
    };
  }
}

export default BasePremium;
