import React, {useCallback, useMemo} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import GenericPage from '../shared/components/GenericPage';
import {useAdvisorConfiguration} from './config/advisorConfig';
import Strings from '../../../utilities/Strings';
import createStyles from './style';

const AdvisorPage = () => {
  const navigation = useNavigation();
  const config = useAdvisorConfiguration();
  const style = useMemo(() => createStyles(), []);

  const handleBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <SafeAreaView style={style.safeArea} edges={['top']}>
      <GenericPage
        pageName={Strings.ADVISOR_TEXT}
        title={Strings.ADVISOR_TEXT}
        subtitle={Strings.PB_ADVISOR_TITLE}
        type="advisor"
        showBackButton={true}
        onBackPress={handleBackPress}
        dataHook={config.dataHook}
        filterHook={config.filterHook}
        navigationHook={config.navigationHook}
        tabs={config.tabs}
        renderItem={config.renderItem}
        keyExtractor={config.keyExtractor}
        EmptyComponent={config.EmptyComponent}
      />
    </SafeAreaView>
  );
};

export default React.memo(AdvisorPage);
