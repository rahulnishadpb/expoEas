import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import createStyles from '../style';

const FloatingActionButton = ({onPress}) => {
  const style = createStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={style.fabButton}>
      <Text style={style.fabIcon}>+</Text>
    </TouchableOpacity>
  );
};

export default FloatingActionButton;
