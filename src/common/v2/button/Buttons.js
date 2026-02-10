import React from 'react';
import {Image, Text, TouchableOpacity} from 'react-native';
import { useMemo } from 'react';
import createStyles from './style';

const ButtonWithStaticIcon = props => {
  const style = useMemo(() => createStyles(), []);
  return (
    <TouchableOpacity
      disabled={props.disabled}
      style={
        props.disabled ? style.disabledButtonContainer : style.buttonContainer
      }
      onPress={props.onPress}>
      {props.icon ? (
        <Image
          style={{height: 20, width: 20, marginRight: '10%'}}
          source={props.icon}
        />
      ) : null}
      <Text style={style.titleStyle}>{props.title}</Text>
    </TouchableOpacity>
  );
};

export default ButtonWithStaticIcon;

