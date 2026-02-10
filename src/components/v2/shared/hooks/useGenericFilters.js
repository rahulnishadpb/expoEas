import {useState, useMemo, useCallback, useEffect} from 'react';

export const useGenericFilters = (config) => {
  const {
    type, // 'policies', 'queries', 'recentSearch', or 'payments'
    data = [],
    activePolicies = [],
    inactivePolicies = [],
    tabs,
    initialTab,
    dynamicTabs = false, // For payments, only show tabs with data
  } = config;

  // Default tab object for cases where there are no tabs
  const defaultTab = useMemo(() => ({ id: null, title: 'All' }), []);
  
  const [selectedTab, setSelectedTab] = useState(initialTab || tabs?.[0] || defaultTab);

  // Dynamic tabs for payments - only show tabs that have data
  const availableTabs = useMemo(() => {
    if (!dynamicTabs || type !== 'payments') {
      return tabs || [];
    }

    if (!data?.length) {
      return [tabs[0]]; // Only show "All" tab
    }

    // Get unique countryProductIds from data
    const availableProductIds = new Set(
      data.map(item => item.countryProductId),
    );

    // Filter tabs to only include those with data (always include "All" tab with id 0)
    return tabs.filter(
      tab => tab.id === 0 || availableProductIds.has(tab.id),
    );
  }, [data, tabs, type, dynamicTabs]);

  // Reset selected tab if it's no longer available
  useEffect(() => {
    if (dynamicTabs && type === 'payments' && selectedTab) {
      const isCurrentTabAvailable = availableTabs.some(
        tab => tab.id === selectedTab.id,
      );
      if (!isCurrentTabAvailable) {
        setSelectedTab(availableTabs[0] || tabs[0] || defaultTab);
      }
    }
  }, [availableTabs, selectedTab?.id, tabs, type, dynamicTabs, defaultTab]);

  const getBadgeCount = useCallback((tabId) => {
    if (!data || data.length === 0) {
      return 0;
    }

    if (type === 'policies') {
      switch (tabId) {
        case 'active':
          return activePolicies.length > 0 ? activePolicies.length : data.filter(item => item.policyStatus === 'Active').length;
        case 'inactive':
          return inactivePolicies.length > 0 ? inactivePolicies.length : data.filter(item => item.policyStatus === 'Inactive').length;
        default:
          return 0;
      }
    } else if (type === 'recentSearch') {
      switch (tabId) {
        case 'all':
          return data.length;
        case 'recent':
          // Filter items from last 7 days
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
          return data.filter(item => {
            const itemDate = new Date(item.bookedOn || item.visitedOn || item.date);
            return itemDate >= sevenDaysAgo;
          }).length;
        default:
          return 0;
      }
    } else if (type === 'payments') {
      // For payments, filter by countryProductId
      if (tabId === 0) {
        return data.length; // All payments
      }
      return data.filter(item => item.countryProductId === tabId).length;
    } else if (type === 'advisor') {
      // For advisor, return total count
      return data.length;
    } else {
      // For queries
      switch (tabId) {
        case 0: // All
          return data.length;
        case 1: // Open
          return data.filter(item =>
            ['Query Received', 'Query In-Progress'].includes(item.ticketStatus)
          ).length;
        case 2: // Closed
          return data.filter(item =>
            ['Query Resolved'].includes(item.ticketStatus)
          ).length;
        default:
          return 0;
      }
    }
  }, [data, activePolicies, inactivePolicies, type]);

  const filteredData = useMemo(() => {
    if (type === 'policies') {
      if (selectedTab?.id === 'active') {
        if (activePolicies.length > 0) {
          return activePolicies;
        } else {
          return data.filter(item => item.policyStatus === 'Active');
        }
      } else if (selectedTab?.id === 'inactive') {
        if (inactivePolicies.length > 0) {
          return inactivePolicies;
        } else {
          return data.filter(item => item.policyStatus === 'Inactive');
        }
      }
      return data;
    } else if (type === 'recentSearch') {
      if (selectedTab?.id === 'all') {
        return data;
      } else if (selectedTab?.id === 'recent') {
        // Filter items from last 7 days
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        return data.filter(item => {
          const itemDate = new Date(item.bookedOn || item.visitedOn || item.date);
          return itemDate >= sevenDaysAgo;
        });
      }
      return data;
    } else if (type === 'payments') {
      // For payments, filter by countryProductId
      if (selectedTab?.id === 0) {
        return data; // All payments
      }
      return data.filter(item => item.countryProductId === selectedTab?.id);
    } else if (type === 'advisor') {
      // For advisor, no filtering needed - just return all data
      return data;
    } else if (type === 'raiseQuery') {
      // For raiseQuery, no filtering needed - just return all data
      return data;
    } else {
      // For queries
      return data.filter(item => {
        if (selectedTab?.id === 1) {
          return ['Query Received', 'Query In-Progress'].includes(item.ticketStatus);
        } else if (selectedTab?.id === 2) {
          return ['Query Resolved'].includes(item.ticketStatus);
        } else {
          return true; // All
        }
      });
    }
  }, [data, activePolicies, inactivePolicies, selectedTab, type]);

  const tabHandler = useCallback((tab) => {
    setSelectedTab(tab);
  }, []);

  return {
    selectedTab,
    filteredData,
    getBadgeCount,
    tabHandler,
    availableTabs, // For dynamic tabs support
  };
};
