import React, { useMemo } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useSelector } from 'react-redux';
import RenderHtml from 'react-native-render-html';
import createStyles from './style';

const Notice = ({ message }) => {
  const { width } = useWindowDimensions(); // Get screen width for proper rendering
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <RenderHtml contentWidth={width} source={{ html: message }} />
    </View>
  );
};

export default Notice;
