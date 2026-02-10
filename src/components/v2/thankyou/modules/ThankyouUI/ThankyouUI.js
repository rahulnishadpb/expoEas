import React, {useMemo, useState} from 'react';
import {View, ScrollView, RefreshControl} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import ThankyouStatus from '../thankyouStatus/ThankyouStatus';
import PaymentList from '../../../checkout/paymentList/PaymentList';
import ViewPolicyDetailsButton from '../../viewPolicyDetailsButton/ViewPolicyDetailsButton';
import BlockReasonBanner from '../../../checkout/noteBanner/BlockReasonBanner';
import SettlementPayButton from '../../settlementPayButton/SettlementPayButton';
import Loader from '../../../../../common/v2/loader/Loader';
import TransactionDetails from '../../transactionDetails/TransactionDetails';
import PaymentSettle from '../../paymentRelease/PaymentSettle';
import IntialHeader from '../../../header/IntialHeader';
import createStyles from './ThankyouStyle';
import FallbackPopup from '../../../fallbackPopup/FallbackPopup';
import ThankYouNote from '../thankyouNotes/ThankYouNote';
import RenderPremiumBreakup from './RenderPremiumBreakup';
import URLUtils from '../../../../../utilities/URLUtils';
import ThankyouBanner from './ThankyouBanner';
import RouteKeys from '../../../../../utilities/keys/RouteKeys';

const ThankyouUI = ({onRefreshHandler, navigateToNext}) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const {
    planData,
    enquiries,
    paymentGateway,
    payButtonLabel,
    fallback,
    isPageLoading,
    isPaymentLoading,
  } = useSelector(state => state.thankyou);
  const fallbackData = useSelector(state => state.thankyou?.fallback);
  const styles = useMemo(() => createStyles(), []);
  const [isTransactionPopupVisible, setIsTransactionPopupVisible] =
    useState(false);
  const [showPaymentsList, setShowPaymentsList] = useState(false);
  const [isDetailsPopVisible, setIsDetailsPopVisible] = useState(false);
  const [selectedPG, setSelectedPG] = useState(null);

  let isCrossSell = enquiries?.enquiries?.[0]?.isCrossEligible;
  const DetailsPopupHandler = () => {
    setIsDetailsPopVisible(isDetailsPopVisible => !isDetailsPopVisible);
  };

  const transactionDetailsPopupHandler = () => {
    setIsTransactionPopupVisible(
      isTransactionPopupVisible => !isTransactionPopupVisible,
    );
  };
  const handlePayment = () => {
    paymentGateway?.paymentGateways?.length > 1
      ? setShowPaymentsList(!showPaymentsList)
      : navigateToNext(selectedPG);
  };

  const setIsFallbackVisible = status => {
    dispatch(
      fallback({
        ...fallbackData?.fallbackObject,
        isFallbackVisible: status,
      }),
    );
  };
  // Common props object including all preserved functions
  const commonProps = {
    onDetailsPress: DetailsPopupHandler,
    isDetailsPopVisible: isDetailsPopVisible,
    DetailsPopupHandler,
    transactionDetailsPopupHandler: transactionDetailsPopupHandler,
    isTransactionPopupVisible,
    isPopupVisible: isTransactionPopupVisible,
    onPayment: handlePayment,
    navigateToNext,
  };
  if (fallbackData?.isFallbackVisible && fallbackData?.fallbackObject) {
    if (!fallbackData?.fallbackObject?.config?.message) {
      URLUtils.validateFallbackRedirection(
        navigation,
        fallbackData?.fallbackObject,
      );
      return null;
    }
    return (
      <FallbackPopup
        isFallbackVisible={fallbackData?.isFallbackVisible}
        setIsFallbackVisible={setIsFallbackVisible}
        fallbackConfig={fallbackData?.fallbackObject}
      />
    );
  }

  if (!planData || !enquiries) return null;
  return (
    <>
      {(isPageLoading || isPaymentLoading) && <Loader />}
      <SafeAreaView style={styles.screen}>
        <View style={{flex: 1}}>
          <ScrollView
            refreshControl={
              <RefreshControl
                refreshing={isPageLoading}
                onRefresh={onRefreshHandler}
                indicatorStyle={'black'}
              />
            }>
            <IntialHeader
              onBackHandler={() => navigation.navigate(RouteKeys.PB_TABS)}
              adjacentTitle="Go to Home"
            />
            <ThankyouStatus />
            {showPaymentsList ? (
              <PaymentList
                v2Quotes={planData}
                onBackToPremiumHandler={() => setShowPaymentsList(false)}
                availablePaymentGateways={paymentGateway?.paymentGateways}
                getValue={setSelectedPG}
              />
            ) : (
              <RenderPremiumBreakup {...commonProps} />
            )}
            {[4, 5].includes(planData?.countryProductId) && (
              <TransactionDetails {...commonProps} />
            )}
            <ViewPolicyDetailsButton />
            {(planData?.isPaymentActionRequired ||
              planData?.releasedAmount?.id > 0) && (
              <PaymentSettle navigateToNext={navigateToNext} />
            )}

            {isCrossSell && <ThankyouBanner />}

            <ThankYouNote />
          </ScrollView>
        </View>
        {paymentGateway?.blockedReasonHtml && (
          <BlockReasonBanner html={paymentGateway?.blockedReasonHtml} />
        )}
        {payButtonLabel && planData?.settlementIds?.length > 0 && (
          <SettlementPayButton
            label={payButtonLabel}
            onPressHandler={handlePayment}
          />
        )}
      </SafeAreaView>
    </>
  );
};

export default React.memo(ThankyouUI);
