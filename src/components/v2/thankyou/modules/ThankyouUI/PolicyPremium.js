export const calculatePremium = (planDetails, enquiryData) => {
  const {
    paidAmount,
    basicPremium,
    tax,
    paymentFrequency,
    existingBasicPremium,
    addonPremium,
    existingAddonPremium,
    payableAmount,
    releasedAmount,
    isPaymentActionRequired,
  } = planDetails || {};
  const frequencyId = paymentFrequency?.id;
  const policyNumber = enquiryData?.bookings?.items?.[0]?.policyNumber;
  const isOneTimeOrAnnual = [20, 1].includes(frequencyId);
  if (paidAmount?.id === 0) {
    return (
      (basicPremium?.id || 0) +
      (addonPremium?.id || 0) +
      (tax?.id || 0)
    ).toFixed(2);
  }
  if (paidAmount?.id > 0) {
    if (isPaymentActionRequired && payableAmount?.id > 0) {
      return payableAmount?.id || 0;
    }
    if (releasedAmount?.id > 0) {
      return releasedAmount?.id || 0;
    }
    if (policyNumber && !isOneTimeOrAnnual) {
      return (
        (existingBasicPremium?.id || 0) + (addonPremium?.id || 0)
      ).toFixed(2);
    }
    return (
      (existingBasicPremium?.id || 0) +
      (existingAddonPremium?.id || 0) +
      (payableAmount?.id || 0)
    ).toFixed(2);
  }
  return 0;
};

const formatCurrency = (amount) => {
    return '$' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
  };


export const renderPolicyPremium = (countryProductId, planData, parentEnquiries, isUsd = false) => {
    let premium = 0;
    if (countryProductId == 3) {
      premium = (
        planData?.basicPremium?.id +
        planData?.addonPremium?.id +
        planData?.tax?.id
      ).toFixed(2);
    } else if (countryProductId == 1 || countryProductId == 5) {
      premium = calculatePremium(planData, parentEnquiries);
    } else {
      premium = (
        planData?.basicPremium?.id -
        planData?.insurerDiscount?.id +
        planData?.addonPremium?.id +
        planData?.tax?.id
      ).toFixed(2);
    }
    if (isUsd) {
      let aedToUSDExchangeRate = 0.27137;

      return (
        'Approx. USD ' + formatCurrency(premium * aedToUSDExchangeRate)
      );
    }
    return 'AED ' + premium;
};
