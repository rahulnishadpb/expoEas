import React, {useCallback} from 'react';
import {useGenericData} from '../../shared/hooks/useGenericData';
import {useGenericFilters} from '../../shared/hooks/useGenericFilters';
import {useGenericNavigation} from '../../shared/hooks/useGenericNavigation';
import {processPolicyData} from '../../shared/utils/dataProcessors';
import {getMyPoliciesList} from '../api/myPoliciesApiCall';
import {POLICY_TABS} from '../hooks/usePolicyFilters';
import PolicyStatusCardV3 from '../../card/policyStatusCardV3/PolicyStatusCardV3';
import Strings from '../../../../utilities/Strings';
import NoDataFound from '../../noDataFound/NoDataFound';

export const usePoliciesConfiguration = () => {
  // Data hook configuration
  const dataConfig = {
    type: 'policies',
    apiCall: getMyPoliciesList,
    dataProcessor: processPolicyData,
    cacheKey: 'policies',
  };

  const dataHook = useGenericData(dataConfig);

  // Filter hook configuration
  const filterConfig = {
    type: 'policies',
    data: dataHook.data,
    activePolicies: dataHook.activePolicies,
    inactivePolicies: dataHook.inactivePolicies,
    tabs: POLICY_TABS,
    initialTab: POLICY_TABS[0],
  };

  const filterHook = useGenericFilters(filterConfig);

  // Navigation hook
  const navigationHook = useGenericNavigation('policies');

  // Render item function
  const renderItem = useCallback(({item, index}) => (
    <PolicyStatusCardV3
      key={`policy-${index}-${item.id || item.pbMatrixLeadId || 'unknown'}`}
      item={item}
      onViewHandler={navigationHook.onViewHandler}
    />
  ), [navigationHook.onViewHandler]);

  // Key extractor
  const keyExtractor = useCallback((item, index) => {
    return `policy-${index}-${item.id || item.pbMatrixLeadId || 'unknown'}`;
  }, []);

  // Empty component
  const EmptyComponent = useCallback(({selectedTab, allData}) => {
    const getEmptyMessage = () => {
      if (allData?.length === 0) {
        return Strings.NO_POLICIES_FOUND;
      } else if (selectedTab?.id === 'active') {
        return Strings.NO_ACTIVE_POLICIES_AVAILABLE;
      } else if (selectedTab?.id === 'inactive') {
        return Strings.NO_INACTIVE_POLICIES_AVAILABLE;
      } else {
        return Strings.NO_POLICIES_ARE_AVAILABLE;
      }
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
    tabs: POLICY_TABS,
  };
};
