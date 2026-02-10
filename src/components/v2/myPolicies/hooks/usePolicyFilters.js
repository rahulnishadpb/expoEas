import {useState, useMemo, useCallback} from 'react';

export const POLICY_TABS = [
  {label: 'Active', id: 'active'},
  {label: 'Inactive', id: 'inactive'},
];

export const POLICY_STATUS_FILTERS = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export const usePolicyFilters = (policiesListData = [], activePolicies = [], inactivePolicies = []) => {
  const [selectedTabs, setSelectedTabs] = useState({name: 'Active', id: 'active'});

  const getBadgeCount = useCallback((tabId) => {
    if (!policiesListData || policiesListData.length === 0) {
      return 0;
    }

    switch (tabId) {
      case 'active':
        return activePolicies.length > 0 ? activePolicies.length : policiesListData.filter(item => item.policyStatus === POLICY_STATUS_FILTERS.ACTIVE).length;
      case 'inactive':
        return inactivePolicies.length > 0 ? inactivePolicies.length : policiesListData.filter(item => item.policyStatus === POLICY_STATUS_FILTERS.INACTIVE).length;
      default:
        return 0;
    }
  }, [policiesListData, activePolicies, inactivePolicies]);

  const filteredPolicies = useMemo(() => {
    if (selectedTabs.id === 'active') {
      if (activePolicies.length > 0) {
        return activePolicies;
      } else {
        return policiesListData.filter(item => item.policyStatus === POLICY_STATUS_FILTERS.ACTIVE);
      }
    } else if (selectedTabs.id === 'inactive') {
      if (inactivePolicies.length > 0) {
        return inactivePolicies;
      } else {
        return policiesListData.filter(item => item.policyStatus === POLICY_STATUS_FILTERS.INACTIVE);
      }
    }
    return policiesListData;
  }, [activePolicies, inactivePolicies, policiesListData, selectedTabs.id]);

  const tabHandler = useCallback((tab) => {
    setSelectedTabs(tab);
  }, []);

  return {
    selectedTabs,
    filteredPolicies,
    getBadgeCount,
    tabHandler,
  };
};
