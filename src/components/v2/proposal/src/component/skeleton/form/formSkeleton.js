import React, { useRef, useEffect, useMemo } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import createStyles from './style';

const SCREEN_WIDTH = Dimensions.get('window').width;

const FormSkeleton = () => {
  const styles = useMemo(() => createStyles(), []);
  const shimmerTranslate = useRef(new Animated.Value(-1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerTranslate, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const translateX = shimmerTranslate.interpolate({
    inputRange: [-1, 1],
    outputRange: [-SCREEN_WIDTH, SCREEN_WIDTH],
  });

  const shimmerStyle = {
    ...StyleSheet.absoluteFillObject,
    transform: [{ translateX }],
  };

  const repeatedItems = Array.from({ length: 30 });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.heading}>
        <View style={styles.headingLine}>
          <Animated.View style={shimmerStyle}>
            <LinearGradient
              colors={styles.shimmerColors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
        </View>
      </View>

      <View style={styles.grid}>
        {repeatedItems.map((_, index) => (
          <View key={index} style={styles.item}>
            <Animated.View style={shimmerStyle}>
              <LinearGradient
                colors={styles.shimmerColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default FormSkeleton;
