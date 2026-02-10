import {View, Text, Image, TouchableOpacity, Platform} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';
import PaymentCard from './PaymentCard';

const PaymentList = ({
  onBackToPremiumHandler,
  KnowMoreModalHandler,
  availablePaymentGateways,
  v2Quotes,
  finalPayableAmount,
  getValue = value => value,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [selectedCheckbox, setSelectedCheckbox] = useState(null);

  useEffect(() => {
    setSelectedCheckbox({
      [availablePaymentGateways[0].paymentGatewayName]: true,
    });
    getValue({
      [availablePaymentGateways[0].paymentGatewayName]: true,
    });
  }, []);
  const onPaymentSelectHandler = (availablePaymentGateway, value) => {
    if (value) {
      setSelectedCheckbox({
        [availablePaymentGateway.paymentGatewayName]: value,
      });
      getValue({
        [availablePaymentGateway.paymentGatewayName]: value,
      });
    }
  };
  const paymentCardProps = {
    onBackToPremiumHandler,
    KnowMoreModalHandler,
    availablePaymentGateways,
    v2Quotes,
    getValue,
    ...props,
  };
  return (
    <View style={{marginHorizontal: '2.5%', marginBottom: '2.5%'}}>
      <View>
        <Text
          onPress={() => {
            onBackToPremiumHandler();
          }}
          style={style.termsconditionsText}>
          {Strings.BACK_TO}
        </Text>
      </View>
      <View style={style.amountPayableContainer}>
        <Text style={style.addonsText}>{Strings.AMOUNT_PAYABLE}</Text>
        <Text style={style.addonsText}>{finalPayableAmount}</Text>
      </View>
      <View>
        <View>
          <Text style={style.choosePaymentText}>
            {Strings.CHOOSE_PAYMENT_MODE}
          </Text>
        </View>
        {availablePaymentGateways.map((availablePaymentGateway, i) => {
          return (
            <PaymentCard
              {...paymentCardProps}
              key={availablePaymentGateway.id}
              availablePaymentGateway={availablePaymentGateway}
              selectedCheckbox={selectedCheckbox}
              onPaymentSelectHandler={onPaymentSelectHandler}
            />
          );
        })}
      </View>
    </View>
  );
};
export default PaymentList;
