import {View, Text, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useEffect, useMemo, useState} from 'react';
import {copaymentsEnquiry} from '../api/copayApiCall';
import { useSelector } from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
const Copay = ({
  coPaymentModalHandler,
  copayArray,
  refUrl,
  enquiries,
  singleQuotes,
  setSelectedCopayId,
  ...props
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  const [selectedCopay, setselectedCopay] = useState(null);
  useEffect(() => {
    setselectedCopay(
      copayArray.find(singleCopay => {
        return singleCopay.is_selected;
      })?.copaymentGroupId || null,
    );
  }, []);

  const paymentButtonHandler = singleCopay => {
    let params = null;
    let newEnquiries = enquiries.enquiries.find(singleEnquiries => {
      return singleEnquiries.enquiryType == 'PARENT_ENQUIRY';
    });
    if (newEnquiries && singleQuotes) {
      params = {
        enquiryId: newEnquiries.enquiryId,
        countryProductId: newEnquiries.countryProductId,
        [`${singleQuotes.planId}CopaymentDD`]: {
          dataType: 2,
          value: singleCopay?.copaymentGroupId,
        },
        deviceUuid: newEnquiries.deviceUuid,
        visitId: newEnquiries.visitId,
      };
    }
    if (params) {
      copaymentsEnquiry(params, refUrl)
        .then(res => {
          setselectedCopay(singleCopay?.copaymentGroupId);
          setSelectedCopayId(singleCopay?.copaymentGroupId);
          coPaymentModalHandler();
        })
        .catch(err => {
          console.log(err, 'error at Copay.js');
        });
    }
  };
  return (
    <SafeAreaView style={{flex: 1}}>
      <TouchableOpacity
        activeOpacity={1}
        style={[style.backdrop, {flex: 1}]}
        onPress={() => coPaymentModalHandler()}
      />
      <View style={{backgroundColor:Colors.WHITE}}>
        <View style={style.headerContainer}>
          <View>
            <Text
              style={{
                fontSize: 14,
                fontWeight: 'bold',
                color: Colors.V2_Text,
              }}>
              Co-Payments
            </Text>
          </View>
          <TouchableOpacity onPress={() => coPaymentModalHandler()}>
            <Text style={{color:Colors.V2_Text}}>✗</Text>
          </TouchableOpacity>
        </View>

        {copayArray.map(singleCopay => {
          console.log(singleCopay, 'singleCopay');
          return (
            <View
              key={singleCopay?.copaymentGroupId}
              style={
                selectedCopay == singleCopay?.copaymentGroupId
                  ? style.insurerCardCompare1
                  : style.insurerCardCompare
              }>
              <View
                style={{width: '55%', flexWrap: 'wrap', flexDirection: 'row'}}>
                <Text style={style.text1}>{singleCopay.name}</Text>
              </View>
              <View style={{width: '35%'}}>
                <TouchableOpacity
                  onPress={() => {
                    paymentButtonHandler(singleCopay);
                  }}
                  style={style.premiumButton}>
                  <Text style={style.premiumValueText}>
                    {singleCopay?.unit} {singleCopay?.premium}
                  </Text>
                  <Text style={style.premiumValueText}>
                    {singleCopay?.paymentFrequency}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

export default Copay;
