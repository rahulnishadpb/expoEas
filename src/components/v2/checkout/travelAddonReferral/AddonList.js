import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  TextInput,
} from 'react-native';
import createStyles from './style';
import {useMemo} from 'react';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';
import Icons from '../../../../utilities/IconsV2';
import ButtonsCheckout from '../../../../common/v2/button/ButtonsCheckout';
import Loader from '../../../../common/v2/loader/Loader';

const AddonList = ({
  keys,
  value,
  planData,
  addCrossSellTravelHandler,
  removeAddOnsHandler,
  enquiryId,
  referralPlans = {},
  isCrossSellLoader,
  flightNumberChangeHandler,
  flightNumber,
  typeValuesObject,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [showPremium, setShowPremium] = useState(false);
  const Colors = getColors();
  const inputRef = useRef(null);

  const handleAddPress = (enquiryId, planId, typeValue) => {
    addCrossSellTravelHandler({enquiryId, planId, typeValue});
    setShowPremium(true);
  };
  const handleRemovePress = (referralPlans, value) => {
    removeAddOnsHandler(referralPlans[value.planId]?.enquiryId, value.planId);
    if (value.type === 'DELAY_PASS') {
      setTimeout(() => {
        inputRef?.current?.focus();
      }, 500);
    }
  };
  const policywordingHandle = () => {
    let url = value?.policyWordingUrl;
    Linking.canOpenURL(url)
      .then(res => {
        Linking.openURL(url);
      })
      .catch(err => {
        console.log(err);
      });
  };
  return (
    <View style={style.referralListContainer}>
      <View style={{flexDirection: 'row', width: '100%', bottom: 10}}>
        <View style={style.imgBG}>
          <Image
            style={style.providerLogoImg}
            source={{
              uri: value?.providerLogo,
            }}
          />
        </View>
        <View style={[style.insurerTextContainer]}>
          <View>
            <Text style={style.insurerNameText}>{value?.addOnName}</Text>
          </View>
          <View>
            <TouchableOpacity
              style={style.viewpolicywordingContainer}
              onPress={policywordingHandle}>
              <Text style={style.viewpolicywordingtext}>
                {Strings.POLICY_WORDING}
              </Text>
              <Image
                style={[style.chevronImg, {tintColor: Colors.BLUE_D1}]}
                resizeMode="contain"
                source={{
                  uri: Icons.IC_RIGHT_CHEVRON,
                }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={style.buttonRowContainer}>
        {value.type === 'DELAY_PASS' && (
          <View style={style.textInputSection}>
            {!referralPlans?.[value.planId] &&
            !isCrossSellLoader[value.planId] ? (
              <TextInput
                style={style.inputNumber}
                keyboardType="default"
                placeholderTextColor={Colors.PLACEHOLDER_DARK}
                placeholder={'Example:UAEPB'}
                value={flightNumber}
                onChangeText={text => {
                  flightNumberChangeHandler(text);
                }}
                ref={inputRef}
              />
            ) : (
              <Text style={style.inputNumber}>{flightNumber}</Text>
            )}
          </View>
        )}
        {isCrossSellLoader[value.planId] ? (
          <View style={[style.buttons]}>
            <Loader
              size="small"
              color={Colors.BLUE_D1}
              isLoader={isCrossSellLoader[value.planId]}
            />
          </View>
        ) : (
          <View style={style.buttons}>
            {!referralPlans?.[value.planId] ? (
              <ButtonsCheckout
                disabled={
                  value.type === 'DELAY_PASS' &&
                  !(flightNumber ?? '').toString().trim()
                }
                onPress={() => {
                  handleAddPress(
                    enquiryId,
                    value.planId,
                    typeValuesObject[value.type],
                  );
                }}
                title={`Add ＋`}
              />
            ) : (
              <ButtonsCheckout
                backgroundColor={Colors.ADDON_ORANGEBUTTON}
                onPress={() => {
                  handleRemovePress(referralPlans, value);
                }}
                title={`${referralPlans?.[value.planId].basicPremium.id}  ⌫`}
              />
            )}
          </View>
        )}
      </View>
      <View style={style.greyline}></View>
    </View>
  );
};
export default AddonList;
