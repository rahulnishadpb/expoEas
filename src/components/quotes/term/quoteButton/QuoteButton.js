import React from 'react';
import { useSelector } from 'react-redux';
import { View } from 'react-native';
import styles from './QuoteButtonStyle';
import FormatUtils from '../../../../utilities/FormatUtils';
import { COUNTRY_PRODUCT_IDS } from '../../../../utilities/Constants';
import useToggle from '../../../../hooks/useToggle.hook.js';
import { findEnquiry } from '../../../../utilities/QuoteUtils';
import { useQuotesAndEnquiriesContext } from '../../withQuotesInitPage';
import { useSelectionContext } from '../../selectionButton/PlanSelectionProvider';
import ViewPremium from './ViewPremium';
import SelectionButton from '../../selectionButton/SelectionButton';
import BasicPremium from './BasicPremuium';
import EffectiveSave from '../../effectiveSave/EffectiveSave.js';
import EffectiveSaving from '../../effectiveSave/EffectiveSaving.js';

const FREQUENCY_MASTER_ID = 9;

const QuoteButton = () => {
  const { enquiries, enquiryId, ipData, countryProductId } = useSelector(state => state.quotesReducer);
  const enquiry = findEnquiry(enquiries, enquiryId);
  const { isInternalIp } = ipData;

  const { isViewPremium = false, quote } = useSelectionContext();

  const { proceedHandler } = useSelectionContext();
  const { getQuotesData } = useQuotesAndEnquiriesContext();

  const [effectiveSavingPopup, setEffectiveSavingPopup] = useToggle(false);

  let price = 0;
  if (quote.discountedPremium && quote.discountedPremium.id != 0) {
    price = quote.discountedPremium.id + (quote.tax ? quote.tax.id : 0);
  }
  let showPriceOnRequest = (quote?.referral?.isReferral) || quote?.showPriceOnRequest;
  const isZurichInsurance = countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && quote.planId == 886 && quote.providerId == 54 && quote?.referral?.isReferral == 1;

  let buttonText = '';

  if (isZurichInsurance) {
    buttonText = 'Quote on Request';
  } else if (showPriceOnRequest) {
    if(countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_14){
      buttonText = 'Get Quote';
    } else {
      buttonText = 'Price on Request';
    }
  } else if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_2) {
    buttonText = 'Buy Now';
  } else if (quote.discountedPremium && quote.discountedPremium.value !== 0) {
    buttonText = `${quote.discountedPremium.unit} ${FormatUtils.formatNumber(price)} ${quote.type ? '/' : ''
    }${quote.paymentFrequency?.unit ? quote.paymentFrequency?.unit : ''}`;
  } else {
    buttonText = 'Apply';
  }

  let basicPremium = quote?.basicPremium;
  let discountedPremium = quote?.discountedPremium;

  const checkPremiumCondition = !!basicPremium?.id && discountedPremium?.id && basicPremium.id - discountedPremium.id >= 1 && !isZurichInsurance && !showPriceOnRequest;

  const isNotClickable = (countryProductId != COUNTRY_PRODUCT_IDS.PRODUCT_ID_14 && showPriceOnRequest || isZurichInsurance) ? !isInternalIp : false;
  const checkingFrequencyVisibility = () => {
    const frequencyValues = enquiry?.filters?.find(f => f.filterSortMasterId === FREQUENCY_MASTER_ID)?.values ?? [];
    let _id = frequencyValues?.[0] === '1' ? '12' : frequencyValues?.[0];
    return quote.availablePaymentFrequencies?.some(obj => obj.id === Number(_id));
  };

  const handleEffectiveSavingPopup = () => {
    setEffectiveSavingPopup(!effectiveSavingPopup);
  };

  return (
    <View style={styles.container}>
      {isViewPremium && (
        <View style={styles.premiumBtnValues}>
          <ViewPremium
            premium={discountedPremium}
            tax={quote?.tax?.id}
          />
        </View>
      )}

      {checkPremiumCondition && (
        <BasicPremium
          tax={quote?.tax}
          basicPremium={basicPremium}
          discountedPremium={discountedPremium.id}
          insurerDiscount={quote?.insurerDiscount}
          countryProductId={countryProductId}
        />
      )}

      <SelectionButton
        text={buttonText}
        isNotClickable={(countryProductId == 5 && quote?.providerId == 64) ? false : isNotClickable}
        usePriceButtonStyle={true}
      />
{/*
      {checkingFrequencyVisibility() && (
        <PaymentFrequencyFilter
          quote={quote}
          planId={quote?.planId}
          availablePaymentFrequencies={quote?.availablePaymentFrequencies}
          getQuotes={getQuotesData}
        />
      )} */}

      {quote?.effectiveSaving && (
        <EffectiveSave
          effectiveSaving={quote?.effectiveSaving}
          isPayTermAvailable={quote.isPayTermAvailable}
          handleEffectiveSavingPopup={handleEffectiveSavingPopup}
        />
      )}

      {effectiveSavingPopup && (
        <EffectiveSaving
          quote={quote}
          handleEffectiveSaving={handleEffectiveSavingPopup}
          goToNext={proceedHandler}
        />
      )}
    </View>
  );
};

export default QuoteButton;
