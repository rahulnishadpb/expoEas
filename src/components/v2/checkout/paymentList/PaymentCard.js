import {View, Text, Image, TouchableOpacity} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import CheckBoxCheckout from '../inputsType/checkbox/CheckBoxCheckout';import createStyles from './style';
import createCommonStyles from '../../../../common/Common.styles';
import Strings from '../../../../utilities/Strings';

import Icons from '../../../../utilities/IconsV2';
import getColors from '../../../../utilities/Color';

const PaymentCard = ({
  onBackToPremiumHandler,
  KnowMoreModalHandler,
  availablePaymentGateway,
  availablePaymentGateways,
  v2Quotes,
  selectedCheckbox,
  onPaymentSelectHandler,
  getValue = value => value,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const commonStyle = useMemo(
    () => createCommonStyles(),
    [],
  );
  const Colors = getColors();

  const RenderPaymentCard = () => {
    switch (availablePaymentGateway.paymentGatewayId) {
      case 33:
        return (
          <View style={style.tabbyMainContainer}>
            <View style={style.tabbySubContainer1}>
              <CheckBoxCheckout
                isPaymentList={true}
                getValue={value => {
                  onPaymentSelectHandler(availablePaymentGateway, value);
                }}
                isCircular={true}
                value={
                  selectedCheckbox?.[availablePaymentGateway.paymentGatewayName]
                }
                label={`Split in 4 interest-free payments of ${v2Quotes?.payableAmount?.id} AED`}
                url={availablePaymentGateway.img}
              />
            </View>
            <View style={style.tabbySubContainerDivider} />
            <View>
              <View style={style.getWhatContainer}>
                <Text style={style.getWhatText}>{Strings.GET_WHAT_YOU}</Text>
              </View>
            </View>
            <View style={style.getWhatSubContainer}>
              <View style={commonStyle.center}>
                <Image
                  style={{height: 25, width: 25}}
                  source={Icons.IC_CIRCLE25_INDICATOR}
                />
                <Text style={style.aedText}>
                  {+v2Quotes?.payableAmount?.id / 4} {Strings.AED}
                </Text>
                <Text style={style.inMonthText}>{Strings.TODAY}</Text>
              </View>
              <View style={commonStyle.center}>
                <Image
                  style={{height: 25, width: 25}}
                  source={Icons.IC_CIRCLE50_INDICATOR}
                />
                <Text style={style.aedText}>
                  {+v2Quotes?.payableAmount?.id / 4} {Strings.AED}
                </Text>
                <Text style={style.inMonthText}>{Strings.IN_1_MONTH}</Text>
              </View>
              <View style={commonStyle.center}>
                <Image
                  style={{height: 25, width: 25}}
                  source={Icons.IC_CIRCLE75_INDICATOR}
                />
                <Text style={style.aedText}>
                  {+v2Quotes?.payableAmount?.id / 4} {Strings.AED}
                </Text>
                <Text style={style.inMonthText}>{Strings.IN_2_MONTH}</Text>
              </View>
              <View style={commonStyle.center}>
                <Image
                  style={{height: 25, width: 25}}
                  source={Icons.IC_CIRCLE100_INDICATOR}
                />
                <Text style={style.aedText}>
                  {+v2Quotes?.payableAmount?.id / 4} {Strings.AED}
                </Text>
                <Text style={style.inMonthText}>{Strings.IN_3_MONTH}</Text>
              </View>
            </View>
            <View style={{alignSelf: 'flex-end', marginHorizontal: '2.5%'}}>
              <TouchableOpacity
                style={style.viewpolicywordingContainer}
                onPress={() => {
                  KnowMoreModalHandler();
                }}>
                <Text style={style.viewpolicywordingtext}>
                  {Strings.KNOW_MORE}
                </Text>
                <Image
                  style={[
                    style.chevronImg,
                    {tintColor: Colors.RIGHT_IC_BLUE11},
                  ]}
                  resizeMode="contain"
                  source={{
                    uri: Icons.IC_RIGHT_CHEVRON,
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>
        );

      default:
        return (
          <View style={style.nonTabbyMainContainer}>
            <CheckBoxCheckout
              isPaymentList={true}
              label={availablePaymentGateway.paymentGatewayName}
              isCircular={true}
              getValue={value => {
                onPaymentSelectHandler(availablePaymentGateway, value);
              }}
              value={
                selectedCheckbox?.[availablePaymentGateway.paymentGatewayName]
              }
              url={availablePaymentGateway.img}
            />
          </View>
        );
    }
  };
  return <RenderPaymentCard />;
};
export default PaymentCard;
