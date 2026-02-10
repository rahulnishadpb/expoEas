import React, {useMemo} from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import GenericPage from '../shared/components/GenericPage';
import {useRecentSearchConfiguration} from './config/recentSearchConfig';
import Strings from '../../../utilities/Strings';
import createStyles from './style';

const RecentSearch = () => {
  const config = useRecentSearchConfiguration();
  const style = useMemo(() => createStyles(), []);

  return (
    <SafeAreaView style={style.safeArea} edges={['top']}> 
      <GenericPage
        pageName={Strings.RECENT_SEARCH}
        title={Strings.RECENT_SEARCH_TEXT}
        subtitle={Strings.RECENT_SEARCH_SUBTITLE}
        type={Strings.RECENT_SEARCH_TYPE}
        showBackButton={true}
        dataHook={config.dataHook}
        filterHook={config.filterHook}
        navigationHook={config.navigationHook}
        renderItem={config.renderItem}
        keyExtractor={config.keyExtractor}
        EmptyComponent={config.EmptyComponent}
        ListFooterComponent={config.ListFooterComponent}
      />
    </SafeAreaView>
    
  );
};

export default React.memo(RecentSearch);

