import React, {useEffect, useMemo, useState} from 'react';
import {Text, TextInput, TouchableOpacity, View} from 'react-native';

import CommonStyle from '../Common.styles';
import Icons from '../../utilities/Icons';
import RenderHtml from '../../components/v2/quetionContainer/queTypes/renderHtml/RenderHtml';
import Skeleton from '../v2/skeleton/Skeleton';
import Slider from '@react-native-community/slider';
import createStyles from './style';
import validate from '../../utilities/Utils2';
import ValidationUtils from '../../utilities/ValidationUtils';
import getColors from '../../utilities/Color';

const Colors = getColors();

const PBSliderInvestmentV3 = ({
  minimumTrackTintColor = Colors.BLUE1,
  maximumTrackTintColor = '#dde8f5',
  minimumValue = 0,
  maximumValue = 100,
  selectedValue = 70,
  step = 5,
  disabled = false,
  unit = null,
  uniqueKey = null,
  isPercentage = false,
  bannerData = null,
  isButtonVisible = true,

  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const CommonStyles = useMemo(
    () => CommonStyle(),
    [],
  );
  const [rangeValue, setRangeValue] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setIsLoading(true);
    selectedValue ? setRangeValue(selectedValue) : setRangeValue(minimumValue);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, [uniqueKey]);

  useEffect(() => {
    setIsError(props.isError);
    setErrorMessage(props.errorMessage);
  }, [props.isError, props.errorMessage]);

  const onSlidingStart = value => {
    console.log('start', value);
    if (props.onSlidingStart) {
      props.onSlidingStart(value);
    }
  };

  const onSlidingComplete = value => {
    console.log('complete', value);
    if (isPercentage) {
      value = percentageValue(value, minimumValue, maximumValue);
    }
    console.log('on Value change', value, validate(value, props.validations));
    let isValidNumberPattern = '^[0-9]+$';
    isValidNumberPattern = new RegExp(isValidNumberPattern);
    setIsError(!!validate(value, props.validations));
    setErrorMessage(validate(value, props.validations));

    if (isValidNumberPattern.test(value)) {
      if (props.onSlidingComplete) {
        props.onSlidingComplete(value);
      }
      setRangeValue(value);
    }
  };

  const onValueChange = value => {
    if (isPercentage) {
      value = percentageValue(value, minimumValue, maximumValue);
    }
    console.log('on Value change', value, validate(value, props.validations));
    let isValidNumberPattern = '^[0-9]+$';
    isValidNumberPattern = new RegExp(isValidNumberPattern);
    setIsError(!!validate(value, props.validations));
    setErrorMessage(validate(value, props.validations));

    if (isValidNumberPattern.test(value)) {
      if (props.setErrorMessage) {
        props.setErrorMessage(validate(value, props.validations));
      }

      setRangeValue(value);
    }
  };
  const onIncreaseHandler = value => {
    value = +value + step;
    if (isPercentage) {
      value = percentageValue(value, minimumValue, maximumValue);
    }
    console.log(
      'on Increase Value change',
      value,
      validate(value, props.validations),
    );
    let isValidNumberPattern = '^[0-9]+$';
    isValidNumberPattern = new RegExp(isValidNumberPattern);

    if (
      isValidNumberPattern.test(value) &&
      (value <= minimumValue ? true : !validate(value, props.validations))
    ) {
      setIsError(!!validate(value, props.validations));
      setErrorMessage(validate(value, props.validations));
      if (props.onValueChange) {
        props.onValueChange(value);
      }
      if (props.setErrorMessage) {
        props.setErrorMessage(validate(value, props.validations));
      }
      if (props.onSlidingComplete) {
        props.onSlidingComplete(value);
      }
      setRangeValue(value);
    }
  };
  const onDecreaseHandler = value => {
    value = value - step;
    if (isPercentage) {
      value = percentageValue(value, minimumValue, maximumValue);
    }
    let isValidNumberPattern = '^[0-9]+$';
    isValidNumberPattern = new RegExp(isValidNumberPattern);
    console.log('on Decrease Value change', value);
    // validate(222,)
    if (
      isValidNumberPattern.test(value) &&
      (value >= minimumValue ? true : !validate(value, props.validations))
    ) {
      if (props.onValueChange) {
        props.onValueChange(value);
      }
      if (props.setErrorMessage) {
        props.setErrorMessage(validate(value, props.validations));
      }
      if (props.onSlidingComplete) {
        props.onSlidingComplete(value);
      }
      setRangeValue(value);
    }
  };

  const percentageValue = (value, minimumValue, maximumValue) => {
    if (value >= maximumValue) {
      return maximumValue;
    } else if (value <= minimumValue) {
      return minimumValue;
    } else {
      return value;
    }
  };

  if (isLoading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Skeleton type={'strip'} />
      </View>
    );
  }
  return (
    <View>
      <View
        style={[
          CommonStyles.flexRowJustify,
          {alignItems: 'center', marginLeft: 8, marginRight: 8},
        ]}>
        <View style={{width: '50%'}}>
          {ValidationUtils.hasHTMLContent(props.label) ? (
            <RenderHtml htmlContent={props.label} />
          ) : (
            <Text style={style.labelText}>{props.label}</Text>
          )}
        </View>
        <View
          style={[
            style.textInputContainer,
            (isPercentage || unit) && {
              flexDirection: 'row',
              width: '32%',
            },
          ]}>
          <TextInput
            style={[style.textInput, (isPercentage || unit) && {width: 70}]}
            onChangeText={text => {
              onValueChange(+text);
            }}
            value={`${rangeValue}`}
          />
          {isPercentage && (
            <View>
              <Text style={style.perText}>%</Text>
            </View>
          )}
          {unit && (
            <View>
              <Text style={style.unitText11}>{unit}</Text>
            </View>
          )}
        </View>
      </View>
      {isError && (
        <View style={{alignSelf: 'flex-end'}}>
          <Text style={style.investedText}>{errorMessage}</Text>
        </View>
      )}
      {bannerData && Array.isArray(bannerData) && (
        <View style={style.investedBannerContainer}>
          {bannerData.map(item => {
            return (
              <Text key={item.key} style={style.investedBannerText}>
                {item.key} <Text style={{fontWeight: '600'}}>{item.value}</Text>
              </Text>
            );
          })}
        </View>
      )}
      <View style={[CommonStyles.flexRowJustify, style.sliderSection]}>
        {isButtonVisible && (
          <TouchableOpacity
            onPress={() => {
              onDecreaseHandler(rangeValue);
            }}
            style={style.signSection}>
            <Text style={style.signText}>-</Text>
          </TouchableOpacity>
        )}

        <Slider
          style={[
            CommonStyles.marginHorizontal12,
            props.sliderStyle || {width: isButtonVisible ? '80%' : '95%'},
          ]}
          trackStyle={{height: 50, borderRadius: 2}}
          thumbImage={Icons.IC_ROUND}
          thumbTintColor={'transparent'}
          thumbStyle={{
            width: 30,
            height: 30,
          }}
          minimumValue={minimumValue}
          maximumValue={maximumValue}
          minimumTrackTintColor={minimumTrackTintColor}
          maximumTrackTintColor={maximumTrackTintColor}
          value={rangeValue}
          onSlidingComplete={value => {
            onSlidingComplete(value);
          }}
          onSlidingStart={value => {
            onSlidingStart(value);
          }}
          onValueChange={value => onValueChange(value)}
          step={step}
          disabled={disabled}
        />
        {isButtonVisible && (
          <TouchableOpacity
            onPress={() => {
              onIncreaseHandler(rangeValue);
            }}
            style={style.signSection}>
            <Text style={style.signText}>+</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default PBSliderInvestmentV3;
