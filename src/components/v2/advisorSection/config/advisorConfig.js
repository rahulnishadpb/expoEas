import React, {useCallback, useMemo} from 'react';
import {useGenericData} from '../../shared/hooks/useGenericData';
import {useGenericFilters} from '../../shared/hooks/useGenericFilters';
import {useGenericNavigation} from '../../shared/hooks/useGenericNavigation';
import {processAdvisorData} from '../../shared/utils/dataProcessors';
import {getCommunicationHistory} from '../api/callHistoryApiCall';
import {PRODUCT_NAME, ADVISOR_TABS} from '../constants';
import AdvisorCard from '../../card/advisorCard/AdvisorCard';
import Strings from '../../../../utilities/Strings';
import NoDataFound from '../../noDataFound/NoDataFound';

// TODO: Set to false when API is ready with real data
const USE_DUMMY_DATA = false;

// Dummy data for UI testing
const DUMMY_DATA = {
  callHistory: [
    {id: 'call-1', countryProductId: 1, callDate: '2026-01-25', agentName: 'Ahmed Khan', duration: '5 mins'},
    {id: 'call-2', countryProductId: 3, callDate: '2026-01-22', agentName: 'Sara Ali', duration: '10 mins'},
    {id: 'call-3', countryProductId: 2, callDate: '2026-01-18', agentName: 'Mohammed Rashid', duration: '8 mins'},
  ],
  chatHistory: [
    {id: 'chat-1', countryProductId: 1, receivedOn: '2026-01-26', userName: 'Fatima Hassan', message: 'Your car insurance quote is ready'},
    {id: 'chat-2', countryProductId: 14, receivedOn: '2026-01-23', userName: 'Omar Sheikh', message: 'Home insurance renewal reminder'},
    {id: 'chat-3', countryProductId: 5, receivedOn: '2026-01-20', userName: 'Aisha Malik', message: 'Term life policy details shared'},
  ],
};

// Wrapper function to return dummy data or call API
const getAdvisorData = async () => {
  if (USE_DUMMY_DATA) {
    // Simulate API delay and return dummy data
    await new Promise(resolve => setTimeout(resolve, 100));
    return DUMMY_DATA;
  }
  return getCommunicationHistory();
};

export const useAdvisorConfiguration = () => {
  // Data hook configuration
  const dataConfig = {
    type: 'advisor',
    apiCall: getAdvisorData,
    dataProcessor: processAdvisorData,
    cacheKey: 'advisor',
  };

  const dataHook = useGenericData(dataConfig);

  // Process data to add product names
  const processedData = useMemo(() => {
    if (!dataHook.data || !Array.isArray(dataHook.data) || dataHook.data.length === 0) {
      return [];
    }
    return dataHook.data.map(item => ({
      ...item,
      productName: PRODUCT_NAME[item?.countryProductId || 1]?.label || 'N/A',
    }));
  }, [dataHook.data]);

  // Filter hook configuration (no filtering needed, just pass through)
  const filterConfig = {
    type: 'advisor',
    data: processedData,
    tabs: ADVISOR_TABS,
    initialTab: ADVISOR_TABS[0],
  };

  const filterHook = useGenericFilters(filterConfig);

  // Navigation hook (not used for advisor, but required by GenericPage)
  const navigationHook = useGenericNavigation('advisor');

  // Render item function
  const renderItem = useCallback(
    ({item, index}) => (
      <AdvisorCard productName={PRODUCT_NAME} item={item} index={index + 1} onPress={(data) => navigationHook.onViewHandler(data)}/>
    ),
    [],
  );

  // Key extractor
  const keyExtractor = useCallback((item, index) => {
    return `advisor-${index}-${item.id || 'unknown'}`;
  }, []);

  // Empty component
  const EmptyComponent = useCallback(
    () => <NoDataFound text={Strings.YOU_DONT_HAVE_ANY_CONVERSATION_DETAILS} />,
    [],
  );

  return {
    dataHook: {
      ...dataHook,
      data: processedData,
    },
    filterHook,
    navigationHook,
    renderItem,
    keyExtractor,
    EmptyComponent,
    tabs: null, // No tabs for advisor page
  };
};
