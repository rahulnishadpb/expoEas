import {View, Text} from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import { useMemo } from 'react';
import createStyles from './style';
const YellowBanner = ({title = '', ...props}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.healthConditionMainContainer}>
      <View
        style={[
          style.healthConditionContainer,
          props.children && {paddingVertical: '0%', margin: '5%', width: '95%'},
        ]}>
        {props.children ? (
          props.children
        ) : (
          <Text
            style={style.titleText}>
            {title}
          </Text>
        )}
      </View>
    </View>
  );
};

export default YellowBanner;
