import React, {useEffect, useRef} from 'react';
import {Animated, Easing, View, StyleSheet} from 'react-native';
import FastImage from '@d11/react-native-fast-image';

const LoaderNative = ({size = 100, borderWidth = 3, color = '#0165ff'}) => {
  const rotateValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spinAnimation = Animated.loop(
      Animated.timing(rotateValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    spinAnimation.start();
    return () => spinAnimation.stop();
  }, [rotateValue]);

  const rotate = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={[styles.container, {width: size, height: size}]}>
      {/* Rotating Circle */}
      <Animated.View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: borderWidth,
            borderColor: '#dbdcef',
            borderRightColor: color,
            transform: [{rotate}],
          },
        ]}
      />

      {/* Centered Animated GIF */}
      <FastImage
        source={{
          uri: 'https://cdn.policybazaar.ae/pbuae/images/pbloaderanimation.gif',
          priority: FastImage.priority.normal,
        }}
        style={{
          width: size * 0.5,
          height: size * 0.5,
          resizeMode: 'contain',
          position: 'absolute',
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    position: 'absolute',
  },
});

export default LoaderNative;
