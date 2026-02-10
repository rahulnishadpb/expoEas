import React, {useMemo, memo, useState} from 'react';
import {View, Text, TouchableOpacity, Modal} from 'react-native';
import {useSelector} from 'react-redux';

import TransactionPopup from '../../transactionPopup/TransactionPopup';
import LinearGradientView from '../../../../common/LinearGradientView';
import {getProductGradient} from '../../../../utilities/GradientColors';
import {JourneyTitle} from '../../../../utilities/Constants';

import createStyles from './style';
import useTransactionData from './hooks/useTransactionData';
import CardContent from './components/CardContent';

const PaymentHistoryCardItem = ({paymentItem}) => {
  const myaccountState = useSelector(state => state.myaccount);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const style = useMemo(() => createStyles(), [myaccountState.isDarkMode]);
  const [popupVisible, setPopupVisible] = useState(false);

  const data = paymentItem;
  const transactionData = useTransactionData(data);

  // Derived values
  const productName =
    JourneyTitle[data?.countryProductId] || data?.product || 'Insurance';
  const categoryTag = getProductGradient(productName, data?.planName || '');
  const logoUrl =
    data?.supplierLogo || data?.providerLogo || data?.insurerLogo;
  const isSuccess = transactionData?.status === 'SUCCESS';

  const handleCardPress = () => {
    setPopupVisible(true);
  };

  const closePopup = () => {
    setPopupVisible(false);
  };

  return (
    <View style={style.cardWrapper}>
      {/* Category Tag */}
      <LinearGradientView colors={categoryTag.colors} style={style.categoryTag}>
        <Text style={style.categoryTagText}>{categoryTag.label}</Text>
      </LinearGradientView>

      {/* Main Card - All transactions are clickable */}
      <TouchableOpacity
        style={style.cardContainer}
        onPress={handleCardPress}
        activeOpacity={0.7}>
        <CardContent
          logoUrl={logoUrl}
          transactionData={transactionData}
          pgName={data?.pgName}
          isSuccess={isSuccess}
          style={style}
        />
      </TouchableOpacity>

      {/* Transaction Popup Modal */}
      {popupVisible && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={popupVisible}
          onRequestClose={closePopup}>
          <TransactionPopup
            transaction={transactionData}
            istransactionPopup={popupVisible}
            transactionHandler={closePopup}
            cardData={data}
          />
        </Modal>
      )}
    </View>
  );
};

export default memo(PaymentHistoryCardItem);
