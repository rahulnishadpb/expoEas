import React, { useEffect, useRef, useMemo } from 'react';
import { View, Animated, Easing } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

const RippleWaveText = ({ width, styles }) => {
  const translateX = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(translateX, {
        toValue: 300,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  return (
    <View style={[styles.rippleBase, { width }]}>
      <Animated.View
        style={[
          styles.shimmerOverlay,
          { transform: [{ translateX }] },
        ]}
      />
    </View>
  );
};

const FooterSkeleton = () => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.footer}>
      <RippleWaveText width="30%" styles={styles} />
      <RippleWaveText width="30%" styles={styles} />
    </View>
  );
};

export default FooterSkeleton;
