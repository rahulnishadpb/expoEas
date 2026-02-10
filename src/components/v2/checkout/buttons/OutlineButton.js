import {View, Text, TouchableOpacity} from 'react-native';
import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import createStyles from './style';

const OutlineButton = ({
  onPress = () => {},
  type = 'danger',
  title = null,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <TouchableOpacity
      // activeOpacity={0.5}
      style={[
        type == 'danger'
          ? style.outlineButtonDangerContainer
          : style.outlineButtonSuccessContainer,
        props.children && {paddingVertical: '5%', alignItems: 'center',},
        props.outlineColor && {borderColor: props.outlineColor},
      ]}
      onPress={() => onPress()}>
      {props.children || (
        <Text
          style={[
            style.buttonTitleText,
            props.outlineTitleColor && {color: props.outlineTitleColor},
          ]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default OutlineButton;
