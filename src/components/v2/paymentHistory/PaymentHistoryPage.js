import React, {useCallback, useMemo} from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import GenericPage from '../shared/components/GenericPage';
import {usePaymentHistoryConfiguration} from './config/paymentHistoryConfig';
import Strings from '../../../utilities/Strings';
import createStyles from './style';

const PaymentHistoryPage = () => {
  const navigation = useNavigation();
  const config = usePaymentHistoryConfiguration();
  const style = useMemo(() => createStyles(), []);

  const handleBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <SafeAreaView style={style.safeArea} edges={['top']}> 
      <GenericPage
        pageName={Strings.PAYMENT_HISTORY}
        title={Strings.PAYMENT_HISTORY}
        subtitle={Strings.PAYMENT_HISTORY_SUBTITLE}
        type={Strings.PAYMENTS.toLowerCase()}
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

export default React.memo(PaymentHistoryPage);
