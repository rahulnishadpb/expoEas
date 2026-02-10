import React, { useMemo } from 'react';
import {View, Text, StyleSheet} from 'react-native';
import RenderHTML from 'react-native-render-html';
import {useWindowDimensions} from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

const ViewMoreInfo = ({field}) => {
  const {label, content} = field || {};
  const {width} = useWindowDimensions();
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {!!content && (
        <View style={styles.htmlContent}>
          <RenderHTML
            contentWidth={width}
            source={{html: `<div>${content}</div>`}}
            baseStyle={styles.htmlText}
          />
        </View>
      )}
    </View>
  );
};

export default ViewMoreInfo;

const styles = StyleSheet.create({

});
