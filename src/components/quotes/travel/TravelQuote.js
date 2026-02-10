import React, { useEffect, memo } from 'react';
import { View, Text, Image } from 'react-native';
import { useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import Features from './travelFeatures/Features';
import RakBadge from './rakBadge/RakBadge';
import PlanSelectionProvider from '../selectionButton/PlanSelectionProvider';
import SelectionButton from '../selectionButton/SelectionButton';
import withComparePlans from '../hoc/withComparePlans';
import AddToCompare from '../compare/AddToCompare';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants';
import ValidationUtils from '../../../utilities/ValidationUtils';
import FormatUtils from '../../../utilities/FormatUtils';
import styles from './TravelQuoteStyle';

const TravelQuote = memo((props) => {
  const {
    quote,
    countryProductId,
  } = props;

  const {
    badgeColourCode,
    badge1,
    providerLogo,
    providerName,
    planName,
    tabs,
    features = [],
    planId,
    copaymentGroupId,
    insurerColourCode = '#FFFFFF',
    badge2,
  } = quote;

  // Create gradient colors from insurer color to transparent for top-left corner
  const gradientColors = insurerColourCode && insurerColourCode !== '#FFFFFF'
    ? [`${insurerColourCode}30`, `${insurerColourCode}15`, 'transparent']
    : ['transparent', 'transparent', 'transparent'];

  useEffect(() => {
    if (typeof props?.onRender === 'function') {
      props.onRender();
    }
  }, [props]);

  let plan_coPaymentGroupId = copaymentGroupId
    ? `${planId}_${copaymentGroupId}`
    : `${planId}`;

  return (
    <View
      style={[
        styles.travelGridCard,
        countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 && styles.productId2,
      ]}
    >
      <LinearGradient
        colors={gradientColors}
        locations={[0, 0.3, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientOverlay}
      />
      <View style={styles.contentContainer}>
        {ValidationUtils.checkValueExists(badge2) ? <RakBadge data={badge2}/> : null}

        {badge1 && (
          <View style={styles.ribbonBadge}>
            <View style={[styles.badgeContainer, { backgroundColor: badgeColourCode }]}>
              <Text style={styles.badgeText}>{badge1}</Text>
              <View style={[styles.triangleBadge, { borderColor: badgeColourCode }]} />
            </View>
          </View>
        )}

        <View style={styles.logoDetailsCard}>
        <View style={styles.imgDetailsName}>
          <View style={styles.logoTravel}>
            <Image
              style={styles.providerLogo}
              source={{ uri: providerLogo }}
              resizeMode="contain"
            />
          </View>
          <View style={styles.insurerName}>
            <Text style={styles.planName}>{planName}</Text>
            <Text style={styles.providerName}>{providerName}</Text>
          </View>
        </View>
        <View style={styles.compareWrapper}>
          <TravelComparePlan quote={quote} />
        </View>
      </View>

      <Features
        features={features.slice(0, 3)}
        tabs={tabs}
        planId={plan_coPaymentGroupId}
        quote={quote}
      />

      <View style={styles.travelButtonsPremium}>
        <PlanSelectionProvider quote={quote} isViewPremium={true}>
          <TravelQuoteFooter quote={quote} countryProductId={countryProductId} />
        </PlanSelectionProvider>
      </View>
      </View>
    </View>
  );
});

// Footer component to display Premium and Buy Now button side by side
const TravelQuoteFooter = ({ quote, countryProductId }) => {
  const { ipData } = useSelector(state => state.quotesReducer);
  const { isInternalIp } = ipData;

  let price = 0;
  if (quote.discountedPremium && quote.discountedPremium.id !== 0) {
    price = quote.discountedPremium.id + (quote.tax ? quote.tax.id : 0);
  }
  let showPriceOnRequest = (quote?.referral?.isReferral) || quote?.showPriceOnRequest;
  const isZurichInsurance = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && quote.planId === 886 && quote.providerId === 54 && quote?.referral?.isReferral === 1;

  let buttonText = '';
  if (isZurichInsurance) {
    buttonText = 'Quote on Request';
  } else if (showPriceOnRequest) {
    if(countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_14){
      buttonText = 'Get Quote';
    } else {
      buttonText = 'Price on Request';
    }
  } else if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2) {
    buttonText = 'Buy Now';
  } else if (quote.discountedPremium && quote.discountedPremium.value !== 0) {
    buttonText = `${quote.discountedPremium.unit} ${FormatUtils.formatNumber(price)} ${quote.type ? '/' : ''}${quote.paymentFrequency?.unit || ''}`;
  } else {
    buttonText = 'Apply';
  }

  const isNotClickable = (countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_14 && showPriceOnRequest || isZurichInsurance) ? !isInternalIp : false;

  // Format price to 2 decimal places
  const formatPriceWithDecimals = (num) => {
    const numWithDecimals = parseFloat(num).toFixed(2);
    // Split into integer and decimal parts
    const parts = numWithDecimals.split('.');
    const integerPart = FormatUtils.formatNumber(parts[0]);
    return `${integerPart}.${parts[1]}`;
  };

  const premiumAmount = quote.discountedPremium?.id > 0
    ? formatPriceWithDecimals(quote.discountedPremium.id + (quote.tax?.id || 0))
    : null;
  const premiumUnit = quote.discountedPremium?.unit || '';

  return (
    <View style={styles.footerContainer}>
      <View style={styles.premiumContainer}>
        {premiumAmount && (
          <View style={styles.premiumDisplay}>
            <Text style={styles.premiumLabel}>Premium</Text>
            <Text style={styles.premiumValue}>
              {premiumUnit} {premiumAmount}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.buttonContainer}>
        <SelectionButton
          text={buttonText}
          isNotClickable={(countryProductId === 5 && quote?.providerId === 64) ? false : isNotClickable}
          usePriceButtonStyle={true}
        />
      </View>
    </View>
  );
};

// Travel-specific ComparePlan component with custom UI
const TravelComparePlanComponent = ({ id, handleCompare, quote, checked }) => {
  return (
    <AddToCompare
      id={quote.planId}
      labelName="Compare"
      addClass="travel--add-compare-block"
      checked={checked ? true : false}
      quote={quote}
      handleClick={handleCompare}
    />
  );
};

const TravelComparePlan = withComparePlans(TravelComparePlanComponent);

export default TravelQuote;
