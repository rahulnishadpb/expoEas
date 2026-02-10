import React, {useRef, useEffect, useMemo} from 'react';
import {View, Text, TouchableOpacity, Animated, Easing} from 'react-native';
import createStyles from './style';
import getColors from '../../../../utilities/Color';

const CustomSwitch = ({
  title,
  value = false,
  onChange,
  disabled = false,
  errorMessageProp,
  isErrorProp = false,
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();

  const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value ? 1 : 0,
      duration: 200,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const thumbTranslate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 16],
  });

  const trackBackgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.GRAY5, isErrorProp ? Colors.RED : Colors.BLUE10],
  });

  const handleToggle = () => {
    if (!disabled && typeof onChange === 'function') {
      onChange(!value);
    }
  };

  return (
    <View style={style.switchContainer}>
      <TouchableOpacity
        onPress={handleToggle}
        activeOpacity={0.8}
        disabled={disabled}
        style={style.switchTouchable}>
        <Animated.View
          style={[
            style.switchTrack,
            {backgroundColor: trackBackgroundColor},
            disabled && {backgroundColor: Colors.GRAY10},
          ]}>
          <Animated.View
            style={[
              style.switchThumb,
              {transform: [{translateX: thumbTranslate}]},
              disabled && {backgroundColor: Colors.GRAY1},
            ]}
          />
        </Animated.View>
      </TouchableOpacity>
      {!!errorMessageProp && isErrorProp && (
        <Text style={style.errorText}>{errorMessageProp}</Text>
      )}
    </View>
  );
};

export default CustomSwitch;
