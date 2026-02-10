import React, {useCallback, useMemo} from 'react';
import {View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import GenericPage from '../shared/components/GenericPage';
import {useRaiseQueryConfiguration} from './config/raiseQueryConfig';
import Strings from '../../../utilities/Strings';
import createStyles from './style';

const RaiseQuery = () => {
  const navigation = useNavigation();
  const config = useRaiseQueryConfiguration();
  const style = useMemo(() => createStyles(), []);

  const handleBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <SafeAreaView style={style.safeArea} edges={['top']}>
      <View style={{flex: 1}}>
        <GenericPage
          pageName={Strings.RAISE_A_QUERY}
          title={Strings.RAISE_A_QUERY}
          subtitle={Strings.PLEASE_SELECT_A_POLICY}
          type="raiseQuery"
          showBackButton={true}
          onBackPress={handleBackPress}
          dataHook={config.dataHook}
          filterHook={config.filterHook}
          navigationHook={config.navigationHook}
          renderItem={config.renderItem}
          keyExtractor={config.keyExtractor}
          EmptyComponent={config.EmptyComponent}
          ListFooterComponent={config.ListFooterComponent}
          styleOverrides={{
            list: {
              paddingBottom: config.isFormVisible ? 100 : 20,
            },
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default React.memo(RaiseQuery);
