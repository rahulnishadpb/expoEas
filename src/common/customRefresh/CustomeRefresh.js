import React, { useMemo } from 'react';
import {Text} from 'react-native';
import createStyles from './style';

const CustomRefreshText = ({refreshing, refreshingText}) => {
  const style = useMemo(() => createStyles(), []);
  if (refreshing) {
    return <Text style={style.text}>{refreshingText}</Text>;
  }
};
export default CustomRefreshText;
