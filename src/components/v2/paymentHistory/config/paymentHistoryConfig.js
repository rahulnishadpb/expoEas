import React, {useCallback, useMemo} from 'react';
import {useGenericData} from '../../shared/hooks/useGenericData';
import {useGenericFilters} from '../../shared/hooks/useGenericFilters';
import {useGenericNavigation} from '../../shared/hooks/useGenericNavigation';
import {processPaymentData} from '../../shared/utils/dataProcessors';
import {getPaymentHistoryDetails} from '../../card/paymentHistoryCard/api/paymentHistoryApiCall';
import {getProductNameById, PAYMENT_TABS} from '../constants';
import PaymentHistoryCardItem from '../../card/paymentHistoryCard/PaymentHistoryCardItem';
import Configs from '../../../../api/Configs';
import NoDataFound from '../../noDataFound/NoDataFound';
import Strings from '../../../../utilities/Strings';

export const usePaymentHistoryConfiguration = () => {
  // Memoize action params to prevent unnecessary re-renders
  const actionParams = useMemo(
    () => ({
      params: {offset: 0},
      refererUrl: Configs.MYACCOUNT_URL,
    }),
    [],
  );

  // Data hook configuration
  const dataConfig = {
    type: 'payments',
    apiCall: getPaymentHistoryDetails,
    dataProcessor: processPaymentData,
    cacheKey: 'payments',
    actionParams, // Pass required params for API call
  };

  const dataHook = useGenericData(dataConfig);

  // Filter hook configuration
  const filterConfig = {
    type: 'payments',
    data: dataHook.data,
    tabs: PAYMENT_TABS,
    initialTab: PAYMENT_TABS[0],
    dynamicTabs: true, // Only show tabs that have data
  };

  const filterHook = useGenericFilters(filterConfig);

  // Navigation hook (not used for payments, but required by GenericPage)
  const navigationHook = useGenericNavigation('payments');

  // Render item function
  const renderItem = useCallback(
    ({item, index}) => (
      <PaymentHistoryCardItem
        key={`payment-${index}-${item.pgOrderId || 'unknown'}`}
        paymentItem={item}
      />
    ),
    [],
  );

  // Key extractor
  const keyExtractor = useCallback((item, index) => {
    return `payment-${index}-${item.pgOrderId || 'unknown'}`;
  }, []);

  // Empty component
  const EmptyComponent = useCallback(({selectedTab, allData}) => {
    const getEmptyMessage = () => {
      if (!allData || allData.length === 0) {
        return Strings.NO_DATA_PAYMENT_HISTORY;
      }
  
      if (selectedTab?.id === 0) {
        return Strings.NO_DATA_PAYMENT_HISTORY;
      }
  
      const productName = getProductNameById(selectedTab?.id);
      return `No ${productName} payments found`;
    };
  
    return <NoDataFound text={getEmptyMessage()} />;
  }, []);

  return {
    dataHook,
    filterHook,
    navigationHook,
    renderItem,
    keyExtractor,
    EmptyComponent,
    tabs: PAYMENT_TABS,
  };
};

