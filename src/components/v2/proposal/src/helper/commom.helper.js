import StorageKeys from '../../../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../../../utilities/StorageUtils';
import { isLeadPosp } from '../lib/utils';

const ADDITIONAL_SETTLEMENT_ID = 2;
const INSURER_DISCOUNT_ID = 1;
const POLICY_BAZAAR_DISCOUNT = 4

export function getMemberPremium(data, memberEnquiry, planID, countryProductID) {
  let insurerCharges = data?.insurerCharges ?? 0;
  let additionalAmount = memberEnquiry?.settlements.find(_data => _data.settlementTypeId === ADDITIONAL_SETTLEMENT_ID && _data.planId === planID);
  let insurerDiscount = memberEnquiry?.settlements.find(_data => _data.settlementTypeId === INSURER_DISCOUNT_ID && data.planId === planID);
  let policyBazaarDiscount = memberEnquiry?.settlements.find(_data => _data.settlementTypeId === POLICY_BAZAAR_DISCOUNT && data.planId === planID);
  const insurerChargesLabel = countryProductID === 3 ? 'Insurer Charges' : 'Insurer Charges (included)';
  const insurerDiscountLabel = countryProductID === 3 ? 'Insurer Discount' : 'Insurer Discount (included)';

  //creating data based on memberData.
  return [
    { label: 'Basic', value: data?.basicPremium, showData: data.basicPremium > 0, },
    { label: 'Basmah fee (included)', value: data?.basmahValue, showData: data?.basmahValue > 0 },
    { label: 'Loading fee (included)', value: data?.loading, showData: data?.loading > 0 },
    {
      label: insurerChargesLabel, value: insurerCharges, showData: insurerCharges > 0,
      tooltip: { name: additionalAmount?.settlementTypeDisplayName, value: additionalAmount?.amount }
    },
    {
      label: insurerDiscountLabel, value: data?.insurerDiscount, showData: data?.insurerDiscount > 0,
      tooltip: { name: insurerDiscount?.settlementTypeDisplayName, value: insurerDiscount?.amount }
    },
    { label: 'VAT', value: data?.vat, showData: data?.vat > 0 },
    {
      label: 'PB Discount', value: data?.pbDiscount, showData: data?.pbDiscount > 0,
      tooltip: { name: policyBazaarDiscount?.settlementTypeDisplayName, value: policyBazaarDiscount?.amount }
    },
    { label: 'Coupon Discount', value: data.couponDiscount, showData: data?.couponDiscount > 0 }

  ]
}

export function isWhatsappEnabled(enquiries) {
  let { isWhatsappEnabled = false, utmSource = null } = enquiries ?? {};
  let getWhatsappStamp = StorageUtils.getDataFromStorage(StorageKeys.WHATSAPP_TIME_STAMP);
  return !isWhatsappEnabled
    && !(utmSource && isLeadPosp(utmSource))
    && !getWhatsappStamp;
}
