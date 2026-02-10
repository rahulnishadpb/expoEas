import React, {useMemo} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import TransactionDetailsModal from '../transactionDetailsModal/TransactionDetailsModal';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';

const TransactionDetails = ({
  planData,
  enquiries,
  setIsLoader,
  paymentHanlder,
  isTransactionPopupVisible,
  transactionDetailsPopupHandler,
  enquiryId,
  refUrl,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  return (
    <View>
      <TouchableOpacity
        style={style.transactionDetailsContainer}
        onPress={() => {
          transactionDetailsPopupHandler();
        }}>
        <Text style={style.transactionDetailsText}>
          {Strings.TRANSACTION_DETAILS}
        </Text>
        <Image
          style={[style.chevronImg, {tintColor: Colors.RIGHT_IC_BLUE11}]}
          resizeMode="contain"
          source={{
            uri: `https://cdn.policybazaar.ae/pbuae/images/right-mobile-app-chevron.png`,
          }}
        />
      </TouchableOpacity>
      {isTransactionPopupVisible && (
        <Modal
          animationType="fade"
          transparent={true}
          visible={isTransactionPopupVisible}
          onRequestClose={() => {
            transactionDetailsPopupHandler(null);
          }}>
          <SafeAreaView style={style.halfmodalMainSection}>
            <TouchableOpacity
              onPress={() => {
                transactionDetailsPopupHandler(null);
              }}>
              <Image
                style={style.halfmodalCloseIcon}
                resizeMode="contain"
                source={require('../../../../assets/v2/close-black.png')}
              />
            </TouchableOpacity>
            <TransactionDetailsModal
              setIsLoader={setIsLoader}
              planData={planData}
              enquiries={enquiries}
              paymentHanlder={paymentHanlder}
              enquiryId={enquiryId}
              refUrl={refUrl}
            />
          </SafeAreaView>
        </Modal>
      )}
    </View>
  );
};

export default TransactionDetails;
