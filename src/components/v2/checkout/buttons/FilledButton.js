import {View, Text, TouchableOpacity} from 'react-native';
import React, { useMemo } from 'react';
import style from './style';
import { useSelector } from 'react-redux';
import createStyles from './style';

const FilledButton = ({
  onPress = () => {},
  type = 'danger',
  title = null,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <TouchableOpacity
      style={[
        type == 'danger'
          ? style.filledButtonDangerContainer
          : style.filledButtonContainer,
        props.outlineColor && {
          backgroundColor: props.outlineColor,
          borderColor: props.outlineColor,
        },
      ]}
      onPress={() => onPress()}>
      <Text
        style={[
          style.buttonTitleText2,
          props.outlineTitleColor && {color: props.outlineTitleColor},
        ]}>
        {title || props.children}
      </Text>
    </TouchableOpacity>
  );
};

export default FilledButton;
