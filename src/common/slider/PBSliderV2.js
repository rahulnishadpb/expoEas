import {View, Text} from 'react-native';
import React, {useState, useEffect, useMemo} from 'react';
import Slider from '@react-native-community/slider';
import Icons from '../../utilities/Icons';
import CommonStyle from '../Common.styles';
import {BaseStyleV2 as BaseStyles} from '../../utilities/Style';
import ParseHTML from '../html/ParseHTML';
import Loader from '../v2/loader/Loader';
import {useSelector} from 'react-redux';
import getColors from '../../utilities/Color';
import createStyles from './style';
import ValidationUtils from '../../utilities/ValidationUtils';

const Colors = getColors();
const RenderText = ({text, style, containerStyle}) => {
  const parsedHtml = useMemo(() => {
    if (ValidationUtils.hasHTMLContent(parsedHtml)) {
      return (
        <ParseHTML
          htmlContent={text}
          baseFontStyle={style}
          containerStyle={containerStyle}
        />
      );
    } else {
      return <Text style={style}>{text}</Text>;
    }
  }, [text, style, containerStyle]);

  return parsedHtml;
};

const PBSliderV2 = ({
  minimumTrackTintColor = Colors.BLUE1,
  maximumTrackTintColor = '#dde8f5',
  minimumValue = 0,
  maximumValue = 100,
  selectedValue = null,
  step = 1,
  disabled = false,
  unit = 'AED',
  uniqueKey = null,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const CommonStyles = useMemo(
    () => CommonStyle(),
    [],
  );
  const BaseStyle = useMemo(() => BaseStyles(), []);
  const [rangeValue, setRangeValue] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    selectedValue ? setRangeValue(selectedValue) : setRangeValue(minimumValue);
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, [uniqueKey]);
  useEffect(() => {
    selectedValue ? setRangeValue(selectedValue) : setRangeValue(minimumValue);
  }, [selectedValue]);

  const onSlidingStart = value => {
    console.log('start', value);
    if (props.onSlidingStart) {
      props.onSlidingStart(value);
    }
  };

  const onSlidingComplete = value => {
    console.log('complete', value);
    if (props.onSlidingComplete) {
      props.onSlidingComplete(value);
    }
    //  to Avoid mulitple rerendering in slider on every signle change
    console.log('on Value change', value);
    if (props.onValueChange) {
      props.onValueChange(value);
    }
  };

  const onValueChange = value => {
    setRangeValue(value);
  };

  let leftText = `${unit} ${minimumValue?.toLocaleString()}`;
  let rightText = `${unit} ${maximumValue?.toLocaleString()}`;
  if (isLoading) {
    return (
      <View style={{padding: '15%'}}>
        <Loader />
      </View>
    );
  }
  console.log(minimumValue, maximumValue === selectedValue);
  return (
    <View style={style.unitContainer}>
      <Text style={style.unitText}>
        {unit}:{rangeValue?.toLocaleString()}
      </Text>
      <View style={[CommonStyles.flexRowJustify, {width: '100%'}]}>
        <RenderText
          text={'Min'}
          style={[BaseStyle.textDisplayBlue5_12Regular]}
          containerStyle={CommonStyles.bottom12Right0}
        />
        <RenderText
          text={'Max'}
          style={BaseStyle.textDisplayBlue5_12Regular}
          containerStyle={CommonStyles.bottom12Right0}
        />
      </View>
      <Slider
        style={[
          CommonStyles.marginHorizontal12,
          props.sliderStyle || {width: '100%'},
        ]}
        trackStyle={{height: 4, borderRadius: 2}}
        thumbTintColor={minimumTrackTintColor}
        minimumValue={minimumValue}
        maximumValue={maximumValue}
        minimumTrackTintColor={minimumTrackTintColor}
        maximumTrackTintColor={maximumTrackTintColor}
        value={selectedValue && rangeValue == 0 ? selectedValue : rangeValue}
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
      <View style={[CommonStyles.flexRowJustify, {width: '100%'}]}>
        <RenderText
          text={leftText}
          style={BaseStyle.textDisplayBlue5_12Regular}
          containerStyle={CommonStyles.bottom12}
        />
        <RenderText
          text={rightText}
          style={BaseStyle.textDisplayBlue5_12Regular}
          containerStyle={CommonStyles.bottom12Right0}
        />
      </View>
    </View>
  );
};

export default PBSliderV2;
