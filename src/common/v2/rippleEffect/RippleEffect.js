import React, {useRef, useEffect, useMemo} from 'react';
import {View, Animated, Easing, Text} from 'react-native';
import styles from './style'; // Import the styles
import createStyles from './style';
import getColors from '../../../utilities/Color';

const RippleEffect = ({text = 1, isFilled, isDisabled}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animateRipple = () => {
      scale.setValue(0);
      opacity.setValue(1);
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(scale, {
              toValue: 1.5, // Scale to 1.5 times
              duration: 1500,
              easing: Easing.bezier(0.55, 0, 0.34, 1),
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0, // Fade out to opacity 0
              duration: 1500,
              easing: Easing.bezier(0.55, 0, 0.34, 1),
              useNativeDriver: true,
            }),
          ]),
        ]),
      ).start();
    };
    !isDisabled && !isFilled && animateRipple();
    return () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(scale, {
              toValue: 1.5, // Scale to 1.5 times
              duration: 1500,
              easing: Easing.bezier(0.55, 0, 0.34, 1),
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0, // Fade out to opacity 0
              duration: 1500,
              easing: Easing.bezier(0.55, 0, 0.34, 1),
              useNativeDriver: true,
            }),
          ]),
        ]),
      ).stop();
    };
  }, [scale, opacity, isDisabled, isFilled]);

  const rippleStyle = {
    transform: [{scale}],
    opacity: opacity,
  };

  return (
    <View style={{justifyContent: 'center', marginHorizontal: '5%'}}>
      {!isFilled ? (
        <Animated.View style={[style.ripple, rippleStyle]} />
      ) : (
        <View style={[style.ripple, {opacity: 0}]} />
      )}
      <View
        style={[
          style.container,
          (isDisabled || isFilled) && {
            backgroundColor: isFilled ? Colors.GREEN : Colors.DISABLE_GRAY,
            borderColor: isFilled ? Colors.GREEN : Colors.GRAY_LINE,
          },
        ]}>
        <Text
          style={{
            color: isFilled ? Colors.WHITE : Colors.V2_Text,
            fontSize: 14,
          }}>
          {text}
        </Text>
      </View>
    </View>
  );
};

export default RippleEffect;
