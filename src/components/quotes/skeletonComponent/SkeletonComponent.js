import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import { styles } from './SkeletonComponentStyle';

function SkeletonComponent() {
  const shimmerAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startShimmer = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(shimmerAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(shimmerAnimation, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    startShimmer();
  }, [shimmerAnimation]);

  const shimmerStyle = {
    opacity: shimmerAnimation.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0.3, 0.8, 0.3],
    }),
    transform: [
      {
        scaleX: shimmerAnimation.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [0.8, 1.1, 0.8],
        }),
      },
    ],
  };

  return (
    <>
      {[1, 2, 3, 4].map(data => (
        <View key={data} style={styles.skeletonAni}>
          <View style={styles.skeletonAniTop}>
            <Animated.View style={[styles.sklBgColor, styles.sklHeight, styles.sklWidth, styles.radious1, shimmerStyle]} />
            <View style={styles.skeletonFlex}>
              <View style={styles.sklCol}>
                <Animated.View style={[styles.sklBgColor, styles.sklHeight1, styles.titleWidth, styles.radious2, styles.mbSpace, shimmerStyle]} />
                <Animated.View style={[styles.sklBgColor, styles.sklHeight1, styles.titleWidth2, styles.radious2, shimmerStyle]} />
              </View>
              <View style={styles.sklCol}>
                <Animated.View style={[styles.sklBgColor, styles.sklHeight1, styles.titleWidth, styles.radious2, styles.mbSpace, shimmerStyle]} />
                <Animated.View style={[styles.sklBgColor, styles.sklHeight1, styles.titleWidth2, styles.radious2, shimmerStyle]} />
              </View>
              <View style={styles.sklCol}>
                <Animated.View style={[styles.sklBgColor, styles.buttonWidth, shimmerStyle]} />
              </View>
            </View>
          </View>
          <View style={styles.skeletonAniMiddle}>
            <View style={styles.sklFlex2}>
              <Animated.View style={[styles.sklBgColor, styles.sklMiddle, styles.radious2, shimmerStyle]} />
              <Animated.View style={[styles.sklBgColor, styles.sklMiddle, styles.radious2, shimmerStyle]} />
              <Animated.View style={[styles.sklBgColor, styles.sklMiddle, styles.radious2, shimmerStyle]} />
              <Animated.View style={[styles.sklBgColor, styles.sklMiddle, styles.radious2, shimmerStyle]} />
              <Animated.View style={[styles.sklBgColor, styles.sklMiddle, styles.radious2, shimmerStyle]} />
            </View>
          </View>
        </View>
      ))}
    </>
  );
}

export default SkeletonComponent;