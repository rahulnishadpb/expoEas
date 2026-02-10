import React, { useEffect, useRef, useMemo } from 'react';
import { View, Animated, Dimensions } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

const OcrSkeleton = () => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((_, index) => (
        <View key={index} style={styles.card}>
          <SkeletonLine styles={styles} />
          <SkeletonLine styles={styles} />
        </View>
      ))}
    </View>
  );
};

const SkeletonLine = ({ styles }) => {
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      })
    ).start();
  }, [shimmer]);

  const translateX = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 300], // adjust width accordingly
  });

  return (
    <View style={styles.placeholder}>
      <Animated.View
        style={[
          styles.shimmerLine,
          {
            transform: [{ translateX }],
          },
        ]}
      />
    </View>
  );
};

export default OcrSkeleton;
