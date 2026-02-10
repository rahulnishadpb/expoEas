import React, { useMemo } from 'react';
import { View, Animated, Easing } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

const ShineLoader = ({ style, styles }) => {
  const translateX = React.useRef(new Animated.Value(-100)).current;

  React.useEffect(() => {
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
    <View style={[styles.shineBase, style]}>
      <Animated.View
        style={[
          styles.shimmerOverlay,
          {
            transform: [{ translateX }],
          },
        ]}
      />
    </View>
  );
};

const PlanSummarySkeleton = () => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <ShineLoader style={styles.height10Half} styles={styles} />
      <View style={styles.rowGap10}>
        <ShineLoader style={styles.imagePlaceholder} styles={styles} />
        <View style={styles.fullWidth}>
          <ShineLoader style={styles.height10Full} styles={styles} />
          <ShineLoader style={styles.height10Full} styles={styles} />
        </View>
      </View>

      {[1, 2, 3].map(index => (
        <View style={styles.rowGap40} key={index}>
          <ShineLoader style={styles.height10Half} styles={styles} />
          <ShineLoader style={styles.height10Half} styles={styles} />
        </View>
      ))}

      {[1, 2].map(index => (
        <View style={styles.rowGap40} key={`block-${index}`}>
          <ShineLoader style={styles.height20Full} styles={styles} />
        </View>
      ))}
    </View>
  );
};

export default PlanSummarySkeleton;
