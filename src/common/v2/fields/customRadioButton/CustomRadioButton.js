import React, {useMemo, useRef} from 'react';
import {View, Text, TouchableOpacity, Animated, Easing} from 'react-native';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import {useSelector} from 'react-redux';

const CustomRadioButton = ({
  title,
  value,
  isSelected = 0,
  onPress,
  disabled,
  errorMessageProp,
  isErrorProp,
}) => {
  const animatedValue = useRef(new Animated.Value(isSelected ? 1 : 0)).current;
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();

  // Animate selection
  React.useEffect(() => {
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

  return (
    <View style={style.radioContainer}>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        style={style.radioButtonContainer}>
        <Animated.View
          style={[
            style.radioOuter,
            {
              borderColor: isErrorProp ? Colors.RED : Colors.BLUE1,
              transform: [{scale}],
            },
            disabled && {borderColor: Colors.GRAY10},
          ]}>
          {isSelected && (
            <View
              style={[
                style.radioInner,
                {backgroundColor: isErrorProp ? Colors.RED : Colors.BLUE1},
                disabled && {backgroundColor: Colors.GRAY10},
              ]}
            />
          )}
        </Animated.View>
        <Text
          style={[
            style.radioLabel,
            {
              color: isErrorProp ? Colors.RED : Colors.BLUE1,
            },
            disabled && {color: Colors.GRAY1},
          ]}>
          {title}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default CustomRadioButton;
