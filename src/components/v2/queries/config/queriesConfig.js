import React, {useCallback} from 'react';
import {useGenericData} from '../../shared/hooks/useGenericData';
import {useGenericFilters} from '../../shared/hooks/useGenericFilters';
import {useGenericNavigation} from '../../shared/hooks/useGenericNavigation';
import {processQueryData} from '../../shared/utils/dataProcessors';
import {getQueries} from '../api/queriesApiCall';
import {QUERY_TABS} from '../hooks/useQueryFilters';
import QueryListingCard from '../../card/queryListingCard/QueryListingCard';
import ErrorState from '../components/ErrorState';
import FloatingActionButton from '../components/FloatingActionButton';
import {QUERY_STATUS_FILTERS} from '../hooks/useQueryFilters';
import Strings from '../../../../utilities/Strings';
import NoDataFound from '../../noDataFound/NoDataFound';

export const useQueriesConfiguration = () => {
  // Data hook configuration
  const dataConfig = {
    type: 'queries',
    apiCall: getQueries,
    dataProcessor: processQueryData,
    cacheKey: 'queries',
    maxCacheAgeInMinutes: 5,
  };

  const dataHook = useGenericData(dataConfig);

  // Filter hook configuration
  const filterConfig = {
    type: 'queries',
    data: dataHook.data,
    tabs: QUERY_TABS,
    initialTab: QUERY_TABS[0],
  };

  const filterHook = useGenericFilters(filterConfig);

  // Navigation hook
  const navigationHook = useGenericNavigation('queries');

  // Render item function
  const renderItem = useCallback(({item}) => {
    const isActive = QUERY_STATUS_FILTERS.OPEN.includes(item.ticketStatus);

    return (
      <QueryListingCard
        status={isActive}
        cardStatus={isActive ? 'Active' : undefined}
        item={item}
        renderRowData={item?.renderRowData}
        header1lable={item?.productName}
        header1ImgUrl={item?.supplierLogo}
        header2lable={item?.issueName}
        issueName={item?.issueName}
        onViewHandler={navigationHook.onViewHandler}
        isCircularCheckBox={false}
      />
    );
  }, [navigationHook.onViewHandler]);

  // Key extractor - combine multiple fields to ensure uniqueness
  const keyExtractor = useCallback((item, index) => {
    // Combine ticketDetailsId and refObjectId to create a unique key
    // Fallback to index if identifiers are missing
    const ticketId = item.ticketDetailsId || '';
    const refId = item.refObjectId || '';
    const uniqueKey = ticketId && refId
      ? `${ticketId}_${refId}`
      : ticketId || refId || `query-${index}`;
    return uniqueKey;
  }, []);

  // Empty component
  const EmptyComponent = useCallback(({selectedTab, allData}) => {
    const getEmptyMessage = () => {
      if (allData?.length === 0) {
        return Strings.NO_QUERIES_FOUND;
      } else if (selectedTab === QUERY_STATUS_FILTERS.OPEN.id) {
        return Strings.NO_OPEN_QUERIES_AVAILABLE;
      } else if (selectedTab === QUERY_STATUS_FILTERS.CLOSED.id) {
        return Strings.NO_CLOSED_QUERIES_AVAILABLE;
      } else {
        return Strings.NO_QUERIES_ARE_AVAILABLE;
      }   
    };
  
    return <NoDataFound text={getEmptyMessage()} />;
  }, []);

  // Floating action button
  const FloatingActionButtonComponent = useCallback(() => (
    <FloatingActionButton onPress={navigationHook.onRaiseQueryHandler} />
  ), [navigationHook.onRaiseQueryHandler]);

  return {
    dataHook,
    filterHook,
    navigationHook,
    renderItem,
    keyExtractor,
    EmptyComponent,
    ErrorComponent: ErrorState,
    FloatingActionButton: FloatingActionButtonComponent,
    tabs: QUERY_TABS,
  };
};
