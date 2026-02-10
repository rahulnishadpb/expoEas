import {useState, useMemo, useCallback} from 'react';

export const QUERY_TABS = [
  {label: 'All', id: 0},
  {label: 'Open', id: 1},
  {label: 'Closed', id: 2},
];

export const POLICY_TABS = [
  {label: 'Active', id: 0},
  {label: 'InActive', id: 1},
];

export const QUERY_STATUS_FILTERS = {
  OPEN: ['Query Received', 'Query In-Progress'],
  CLOSED: ['Query Resolved'],
};

export const useQueryFilters = (queryDetailsData = []) => {
  const [queryStatus, setQueryStatus] = useState({
    label: 'All',
    id: 0,
  });

  const getBadgeCount = useCallback((tabId) => {
    if (!queryDetailsData || queryDetailsData.length === 0) {
      return 0;
    }

    switch (tabId) {
      case 0: // All
        return queryDetailsData.length;
      case 1: // Open
        return queryDetailsData.filter(item =>
          QUERY_STATUS_FILTERS.OPEN.includes(item.ticketStatus)
        ).length;
      case 2: // Closed
        return queryDetailsData.filter(item =>
          QUERY_STATUS_FILTERS.CLOSED.includes(item.ticketStatus)
        ).length;
      default:
        return 0;
    }
  }, [queryDetailsData]);

  const filteredQueries = useMemo(() => {
    return queryDetailsData.filter(item => {
      if (queryStatus.id === 1) {
        return QUERY_STATUS_FILTERS.OPEN.includes(item.ticketStatus);
      } else if (queryStatus.id === 2) {
        return QUERY_STATUS_FILTERS.CLOSED.includes(item.ticketStatus);
      } else {
        return true; // All
      }
    });
  }, [queryDetailsData, queryStatus.id]);

  const queryStatusHandler = useCallback((status) => {
    setQueryStatus(status);
  }, []);

  return {
    queryStatus,
    filteredQueries,
    getBadgeCount,
    queryStatusHandler,
  };
};
