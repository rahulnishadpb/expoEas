import React, {useRef, useEffect} from 'react';
import {useRoute, useIsFocused} from '@react-navigation/native';
import GenericPage from '../shared/components/GenericPage';
import {useQueriesConfiguration} from './config/queriesConfig';
import StorageUtils from '../../../utilities/StorageUtils';
import Strings from '../../../utilities/Strings';

const Queries = () => {
  const config = useQueriesConfiguration();
  const route = useRoute();
  const {refreshHandler} = config.dataHook;
  const isFocused = useIsFocused();
  const hasRefreshedRef = useRef(false);

  // Clear cache and trigger refresh when navigating with refresh param
  useEffect(() => {
    if (isFocused && route.params?.refresh && !hasRefreshedRef.current) {
      // Clear cache to force fresh data fetch
      StorageUtils.removeDataFromStorage('queries');
      // Trigger hard refresh to fetch fresh data (bypasses cache)
      refreshHandler({isHardRefreshTriggered: true});
      hasRefreshedRef.current = true;

      // Reset after a short delay to allow refresh on next navigation
      setTimeout(() => {
        hasRefreshedRef.current = false;
      }, 2000);
    }
  }, [isFocused, route.params?.refresh, refreshHandler]);

  return (
    <GenericPage
      pageName={Strings.SUPPORT}
      title={Strings.YOUR_QUERIES}
      subtitle={Strings.QUERIES_SUBTITLE}
      type={Strings.QUERIES}
      dataHook={config.dataHook}
      filterHook={config.filterHook}
      navigationHook={config.navigationHook}
      tabs={config.tabs}
      renderItem={config.renderItem}
      keyExtractor={config.keyExtractor}
      EmptyComponent={config.EmptyComponent}
      ErrorComponent={config.ErrorComponent}
      FloatingActionButton={config.FloatingActionButton}
    />
  );
};

export default Queries;
