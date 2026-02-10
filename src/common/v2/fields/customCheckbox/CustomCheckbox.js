import {Animated, Easing, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';

import createStyles from './style';
import getColors from '../../../../utilities/Color';

const CustomCheckbox = ({
  title = 'Option',
  value = '',
  onChange = () => {},
  disabled = false,
  errorMessageProp = '',
  isErrorProp = false,
  ...props
}) => {
  const [isSelected, setIsSelected] = useState(false);
  const animatedValue = useRef(new Animated.Value(isSelected ? 1 : 0)).current;
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();

  // Handle selection state
  useEffect(() => {
    setIsSelected(!!value || value === 0);
  }, [value]);

  // Animate selection
  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isSelected ? 1 : 0,
      duration: 200,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  }, [isSelected]);

  const scale = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 1],
    extrapolate: 'clamp',
  });

  const handlePress = () => {
    if (!disabled && onChange) {
      setIsSelected(prev => {
        onChange(!prev);
        return !prev;
      });
    }
  };

  return (
    <View style={style.checkboxContainer}>
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled}
        style={style.checkboxButtonContainer}>
        <Animated.View
          style={[
            style.checkboxOuter,
            {
              borderColor: isErrorProp ? Colors.RED : Colors.BLUE1,
              transform: [{scale}],
            },
            disabled && {borderColor: Colors.GRAY1},
          ]}>
          {isSelected && (
            <Text
              style={[
                style.checkboxInner,
                {color: isErrorProp ? Colors.RED : Colors.BLUE1},
                disabled && {color: Colors.GRAY1},
              ]}>
              ✓
            </Text>
          )}
        </Animated.View>
        <Text
          style={[
            style.checkboxLabel,
            {
              color: isErrorProp ? Colors.RED : Colors.V2_Text,
            },
            disabled && {color: Colors.GRAY1},
          ]}>
          {title}
        </Text>
      </TouchableOpacity>
      {!!errorMessageProp && isErrorProp && (
        <Text style={style.errorMessage}>{errorMessageProp}</Text>
      )}
    </View>
  );
};

export default CustomCheckbox;
