import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import {SvgUri} from 'react-native-svg';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
const CheckBoxCheckout = ({
  label = null,
  getValue = () => {},
  url = null,
  value = false,
  countryProductId = 17,
  isCircular = false,
  isPaymentList = false,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [isSelected, setSelection] = useState(false);
  useEffect(() => {
    setSelection(value);
  }, [value]);

  const handleCheckboxToggle = () => {
    getValue(!isSelected);
    !isCircular && setSelection(!isSelected);
  };

  return (
    <TouchableOpacity
      style={[
        countryProductId == 3
          ? style.checkboxHealthContainer
          : style.checkboxContainer,
        props.disabled && {backgroundColor: Colors.DISABLE_GRAY},
      ]}
      disabled={props.disabled || false}
      onPress={handleCheckboxToggle}>
      {isCircular ? (
        <View
          style={[
            {
              ...(isSelected
                ? style.isCircularcheckboxChecked
                : style.isCircularcheckboxUnChecked),
            },
            props.disabled && {backgroundColor: Colors.DISABLE_GRAY},
          ]}>
          {isSelected && <View style={style.dotMark} />}
        </View>
      ) : (
        <View
          style={isSelected ? style.checkboxChecked : style.checkboxUnchecked}>
          {isSelected && <Text style={style.checkmark}>✓</Text>}
        </View>
      )}
      {props.children ? (
        <View
          style={[style.labelHealth, {width: isPaymentList ? '65%' : '100%'}]}>
          {props.children}
        </View>
      ) : (
        label && (
          <View
            style={{
              width: isPaymentList ? '65%' : '80%',
              flexDirection: 'row',
              flexWrap: 'wrap',
            }}>
            <Text
              style={
                url
                  ? style.labelWithImg
                  : countryProductId == 3
                  ? style.labelHealth
                  : style.label
              }>
              {label}
            </Text>
          </View>
        )
      )}
      {url?.includes('svg') ? (
        <SvgUri
          {...{height: 35, width: 90, maxWidth: isPaymentList ? '25%' : '10%'}}
          uri={url}
        />
      ) : (
        <Image
          resizeMode="contain"
          style={{
            height: 35,
            width: 90,
            maxWidth: isPaymentList ? '25%' : '10%',
          }}
          source={{uri: url}}
        />
      )}
    </TouchableOpacity>
  );
};
export default CheckBoxCheckout;
