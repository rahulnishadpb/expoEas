import React, { useEffect, useRef, useMemo } from 'react';
import { Animated, View, Dimensions } from 'react-native';
import { useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import createStyles from './style';

const SCREEN_WIDTH = Dimensions.get('window').width;

const Shimmer = ({ style, styles }) => {
  const shimmerTranslate = useRef(new Animated.Value(-1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerTranslate, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      })
    ).start();
  }, [shimmerTranslate]);

  const translateX = shimmerTranslate.interpolate({
    inputRange: [-1, 1],
    outputRange: [-SCREEN_WIDTH, SCREEN_WIDTH],
  });

  return (
    <View style={[styles.shimmerContainer, style]}>
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateX }] }]}>
        <LinearGradient
          colors={styles.shimmerColors}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
};

const ThankYouSkl = () => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <View style={styles.cardHealth}>
        <View style={styles.cardTop}>
          <View style={styles.cardInner}>
            <Shimmer style={styles.textShimmerLarge} styles={styles} />
          </View>
          <View style={styles.subtitle}>
            <Shimmer style={styles.textShimmerSmall} styles={styles} />
          </View>
        </View>
      </View>
    </View>
  );
};

export default ThankYouSkl;
