import React, {useMemo} from 'react';
import {Image, Text, TouchableOpacity, ActivityIndicator} from 'react-native';
import createStyles from './style';

const ButtonsCheckout = props => {
  const style = useMemo(() => createStyles(), []);
  const isLoading = props.isLoading || false;

  return (
    <TouchableOpacity
      disabled={props.disabled || isLoading}
      style={[
        props.disabled || isLoading
          ? style.disabledButtonContainer1
          : style.buttonContainer1,
        props.backgroundColor && {backgroundColor: props.backgroundColor},
      ]}
      onPress={props.onPress}>
      {props.icon ? (
        <Image
          style={{height: 20, width: 20, marginRight: '10%'}}
          source={props.icon}
        />
      ) : null}
      {isLoading ? (
        <ActivityIndicator size="small" color="white" style={{marginRight: 8}} />
      ) : null}
      <Text style={style.titleStyle1}>{props.title}</Text>
    </TouchableOpacity>
  );
};

export default ButtonsCheckout;

