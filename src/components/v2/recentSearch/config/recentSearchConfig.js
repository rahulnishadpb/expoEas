import React, {useCallback, useMemo, useState} from 'react';
import {View} from 'react-native';
import {useGenericData} from '../../shared/hooks/useGenericData';
import {useGenericNavigation} from '../../shared/hooks/useGenericNavigation';
import {processRecentSearchData} from '../../shared/utils/dataProcessors';
import {getRecentSearchList} from '../api/recentSearchApiCall';
import RecentSearchCard from '../RecentSearchCard';
import NoDataFound from '../../noDataFound/NoDataFound';
import SeeMoreSeeLess from '../components/SeeMoreSeeLess';
import Strings from '../../../../utilities/Strings';

const INITIAL_ITEMS_TO_SHOW = 4;

export const useRecentSearchConfiguration = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Data hook configuration
  const dataConfig = {
    type: 'recentSearch',
    apiCall: getRecentSearchList,
    dataProcessor: processRecentSearchData,
    cacheKey: 'recentSearch',
  };

  const dataHook = useGenericData(dataConfig);

  // Filter hook with expand/collapse functionality
  const filterHook = useMemo(() => {
    const allData = dataHook.data || [];
    const shouldShowSeeMore = allData.length > INITIAL_ITEMS_TO_SHOW;
    const filteredData = isExpanded || !shouldShowSeeMore
      ? allData
      : allData.slice(0, INITIAL_ITEMS_TO_SHOW);

    return {
      filteredData,
      selectedTab: null,
      getBadgeCount: () => 0,
      tabHandler: () => {},
      shouldShowSeeMore,
    };
  }, [dataHook.data, isExpanded]);

  const toggleExpand = useCallback(() => {
    setIsExpanded(prev => !prev);
  }, []);

  // Navigation hook
  const navigationHook = useGenericNavigation('recentSearch');

  // Render item function
  const renderItem = useCallback(({item, index}) => (
    <RecentSearchCard
      key={`recent-search-${index}-${item.id || item.url || 'unknown'}`}
      item={item}
      onPress={() => navigationHook.onViewHandler(item)}
    />
  ), [navigationHook]);

  // Key extractor
  const keyExtractor = useCallback((item, index) => {
    return `recent-search-${index}-${item.id || item.url || 'unknown'}`;
  }, []);

  // Empty component
  const EmptyComponent = useCallback(() => {
    return (
      <View style={{marginTop: 90}}>
        <NoDataFound text={Strings.YOU_DONT_HAVE_RECENT_SEARCHES} />
      </View>
    );
  }, []);

  // List footer component for See More/See Less
  const ListFooterComponent = useCallback(() => {
    return (
      <SeeMoreSeeLess
        isExpanded={isExpanded}
        onToggle={toggleExpand}
        show={filterHook.shouldShowSeeMore}
      />
    );
  }, [isExpanded, toggleExpand, filterHook.shouldShowSeeMore]);

  return {
    dataHook,
    filterHook,
    navigationHook,
    renderItem,
    keyExtractor,
    EmptyComponent,
    ListFooterComponent,
  };
};
