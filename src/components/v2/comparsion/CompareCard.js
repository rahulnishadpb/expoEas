import {View, Text, Image, TouchableOpacity} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import createStyles from './style';
import getColors from '../../../utilities/Color';
import SvgImage from '../../../common/v2/image/SvgImage';
const CompareCard = ({
  screen = null,
  singleQuotes,
  onClosePress,
  isCircularCheckBox = false,
  isRemovable = false,
  isPayButtonVisible = false,
  isPriceOnRequestButtonVisible = false,
  value = false,
  disabled = false,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [state, setState] = useState({[singleQuotes.planId]: value});
  const Colors = getColors();
  useEffect(() => {
    setState({[singleQuotes.planId]: value});
  }, [value]);

  const onCheckBoxPressHandler = () => {
    props?.onCheckBoxPressHandler(singleQuotes);
    // !state[singleQuotes.planId]
    //   ? getValue({
    //       planId: singleQuotes.planId,
    //     })
    //   : getValue(null);
  };
  const RenderWrapedChild = ({isCircularCheckBox, ...props}) => {
    if (isCircularCheckBox) {
      return (
        <TouchableOpacity
          disabled={disabled}
          onPress={() => {
            isCircularCheckBox && onCheckBoxPressHandler();
          }}>
          {props.children}
        </TouchableOpacity>
      );
    } else return <View style={style.boxTopShadow}>{props.children}</View>;
  };
  return (
    <RenderWrapedChild isCircularCheckBox={isCircularCheckBox} {...props}>
      <View style={{flexDirection: 'row'}}>
        <View
          style={[
            style.compareCardContainer,
            disabled && {backgroundColor: Colors.DISABLE_GRAY},
          ]}>
          {isRemovable && (
            <TouchableOpacity
              style={style.crossSection}
              onPress={() => onClosePress(singleQuotes.planId)}>
              <Text style={style.crossSection1}>✗</Text>
            </TouchableOpacity>
          )}
          {isCircularCheckBox && (
            <View
              style={
                state[singleQuotes.planId]
                  ? style.checkboxCheckedCricular
                  : style.checkboxUncheckedCricular
              }>
              {state[singleQuotes?.planId] && (
                <View>
                  <Text style={style.checkmark}>✓</Text>
                </View>
              )}
            </View>
          )}
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: -1,
              padding: '2.5%',
            }}>
            <View
              style={{backgroundColor: 'white', marginTop: 6, marginBottom: 5}}>
              {singleQuotes?.providerLogo.includes('svg') ? (
                <SvgImage
                  style={{height: 60, width: 100}}
                  url={singleQuotes?.providerLogo}
                  fill={Colors.GRAY1}
                />
              ) : (
                <Image
                  style={{height: 60, width: 100}}
                  resizeMode="contain"
                  source={{
                    uri: `${singleQuotes?.providerLogo}`,
                  }}
                />
              )}
            </View>
            {screen !== 'compareDetail' ? (
              <Text style={style.nameText}>
                {singleQuotes?.limits?.[0]?.name}
              </Text>
            ) : (
              <Text numberOfLines={1} style={style.nameText}>
                {singleQuotes?.planName}
              </Text>
            )}

            {screen !== 'compareDetail' && (
              <Text style={style.valueText}>
                {singleQuotes?.limits?.[0]?.value}
              </Text>
            )}
          </View>

          {isPayButtonVisible && (
            <TouchableOpacity
              onPress={() => {
                props?.userSelectionHandler?.(singleQuotes.selection, singleQuotes);
              }}
              style={style.premiumContainer}>
              <Text style={style.premiumTextSection}>
                AED {singleQuotes?.basicPremium?.value}
              </Text>
            </TouchableOpacity>
          )}
          {isPriceOnRequestButtonVisible && (
            <TouchableOpacity
              onPress={() => {
                props?.userSelectionHandler?.(singleQuotes.selection, singleQuotes);
              }}
              style={style.priceOnRequestContainer}>
              <Text style={style.premiumValueText2}>Price on Request</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </RenderWrapedChild>
  );
};

export default CompareCard;
