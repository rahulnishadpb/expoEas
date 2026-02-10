import React, { useCallback, useMemo } from 'react';
import { useGenericData } from '../../shared/hooks/useGenericData';
import { useGenericFilters } from '../../shared/hooks/useGenericFilters';
import { useGenericNavigation } from '../../shared/hooks/useGenericNavigation';
import { processRaiseQueryData } from '../../shared/utils/dataProcessors';
import { getRaiseQueryPolicies } from '../api/raiseQueryApiCall';
import RaiseQueryPolicyCard from '../components/RaiseQueryPolicyCard';
import NoDataFound from '../../noDataFound/NoDataFound';
import Strings from '../../../../utilities/Strings';
import Configs from '../../../../api/Configs';

export const useRaiseQueryConfiguration = () => {
  // Memoize action params to prevent unnecessary re-renders
  const actionParams = useMemo(
    () => ({
      params: null,
      refererUrl: Configs.MYACCOUNT_URL,
    }),
    [],
  );

  // Data hook configuration
  const dataConfig = {
    type: 'raiseQuery',
    apiCall: getRaiseQueryPolicies,
    dataProcessor: processRaiseQueryData,
    cacheKey: 'raiseQuery',
    actionParams, // Pass required params for API call
  };

  const dataHook = useGenericData(dataConfig);

  // Filter hook configuration (no filtering needed, just pass through)
  const filterConfig = {
    type: 'raiseQuery',
    data: dataHook.data,
    tabs: [],
    initialTab: null,

  };

  const filterHook = useGenericFilters(filterConfig);

  // Navigation hook (not used for raise query, but required by GenericPage)
  const navigationHook = useGenericNavigation('raiseQuery');

  // Render item function
  const renderItem = useCallback(({ item, index }) => (
    <RaiseQueryPolicyCard
      item={item}
      index={index}
      renderRowData={item.renderRowData}
      onPress={() => navigationHook.onViewHandler(item)}
    />
  ), [navigationHook]);

  // Key extractor
  const keyExtractor = useCallback((item, index) => {
    return `raiseQuery-${index}-${item.id || 'unknown'}`;
  }, []);

  // Empty component
  const EmptyComponent = useCallback(
    () => <NoDataFound text={Strings.NO_POLICY_DETAILS_AVAILABLE} />,
    [],
  );

  return {
    dataHook,
    filterHook,
    navigationHook,
    renderItem,
    keyExtractor,
    EmptyComponent,
    tabs: null, // No tabs for raise query page
  };
};
