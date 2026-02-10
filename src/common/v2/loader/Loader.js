import React, {useState, useEffect} from 'react';
import {View, StyleSheet} from 'react-native';
import LoaderNative from '../../loader/Loader';

export default function Loader({isLoader = true, size = 100, color = '#0165ff', overlay = false}) {
  const [visible, setVisible] = useState(isLoader);

  useEffect(() => {
    setVisible(isLoader);
  }, [isLoader]);

  if (!visible) return null;

  return (
    <View style={overlay ? styles.overlay : styles.container}>
      <LoaderNative size={size} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    zIndex: 999,
  },
});
