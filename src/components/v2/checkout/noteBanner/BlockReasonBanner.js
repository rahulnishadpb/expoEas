import {View} from 'react-native';
import React, { useMemo } from 'react';
import RenderHTML from 'react-native-render-html';
import { useSelector } from 'react-redux';
import createStyles from './style';

const BlockReasonBanner = ({html, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.blockReasonContainer}>
      <RenderHTML contentWidth={400} source={{html}} />
    </View>
  );
};

export default BlockReasonBanner;
