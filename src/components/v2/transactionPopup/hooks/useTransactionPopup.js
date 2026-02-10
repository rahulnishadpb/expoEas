import {useMemo, useState, useCallback} from 'react';
import {Linking} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {getSignedDocUrl} from '../../card/paymentHistoryCard/api/paymentHistoryApiCall';
import Configs from '../../../../api/Configs';
import Strings from '../../../../utilities/Strings';
import RouteKeys from '../../../../utilities/keys/RouteKeys';
import {JourneyTitle} from '../../../../utilities/Constants';
import createStyles from '../style';
import getColors from '../../../../utilities/Color';

/**
 * Custom hook for TransactionPopup logic
 */
const useTransactionPopup = (transaction, cardData, transactionHandler) => {
  const isDarkMode = useSelector(state => state.myaccount?.isDarkMode);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const style = useMemo(() => createStyles(), [isDarkMode]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const Colors = useMemo(() => getColors(), [isDarkMode]);
  const [isLoader, setIsLoader] = useState(false);
  const navigation = useNavigation();

  // Memoized derived values
  const derivedValues = useMemo(() => {
    const _isSuccess = transaction?.status === 'SUCCESS';
    const _countryProductId = cardData?.countryProductId;
    const _productName =
      JourneyTitle[_countryProductId] || cardData?.product || 'Insurance';
    const _planName = cardData?.planName;

    return {
      isSuccess: _isSuccess,
      policyUrl: cardData?.policyUrl,
      enquiryId: cardData?.enquiryId,
      countryProductId: _countryProductId,
      logoUrl:
        cardData?.supplierLogo ||
        cardData?.providerLogo ||
        cardData?.insurerLogo,
      productName: _productName,
      displayName: _planName && _planName !== 'N/A' ? _planName : _productName,
      transactionId:
        cardData?.pgTxnId || transaction?.pgTxnId || '-',
      coverAmount: cardData?.cover
        ? `${Strings.AED} ${cardData.cover.toLocaleString()}`
        : '-',
      premiumAmount: transaction?.txAmount
        ? `${Strings.AED} ${transaction.txAmount}`
        : '-',
    };
  }, [cardData, transaction]);

  const navigateToTalkToExpert = useCallback(() => {
    transactionHandler();
    navigation.navigate(RouteKeys.TALK_TO_EXPERT);
  }, [transactionHandler, navigation]);

  const onSeePolicyHandler = useCallback(async () => {
    const {enquiryId, policyUrl, countryProductId} = derivedValues;
    if (!enquiryId || !policyUrl) {
      return;
    }

    setIsLoader(true);
    try {
      const res = await getSignedDocUrl(
        {url: policyUrl, enquiryId},
        countryProductId,
        Configs.DOMAIN_URL,
      );
      if (res?.ttlDocUrl) {
        Linking.openURL(res.ttlDocUrl);
      }
    } catch (err) {
      console.log('Policy URL error:', err);
    } finally {
      setIsLoader(false);
    }
  }, [derivedValues]);

  // Memoized header style
  const headerStyle = useMemo(
    () => [
      style.headerSection,
      derivedValues.isSuccess ? style.headerSuccess : style.headerFailed,
    ],
    [style, derivedValues.isSuccess],
  );

  // Memoized status style
  const statusStyle = useMemo(
    () => [
      style.statusText,
      derivedValues.isSuccess ? style.statusSuccess : style.statusFailed,
    ],
    [style, derivedValues.isSuccess],
  );

  return {
    style,
    Colors,
    isLoader,
    ...derivedValues,
    headerStyle,
    statusStyle,
    navigateToTalkToExpert,
    onSeePolicyHandler,
  };
};

export default useTransactionPopup;

