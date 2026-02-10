import {View, Text} from 'react-native';
import React from 'react';
import { useMemo } from 'react';
import createStyles from './style';
import getColors from '../../../../utilities/Color';

const NoteBanner = () => {
  const Colors = getColors();
 const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.noteContainer}>
      <Text style={style.notetextContainer}>
        <Text style={{fontWeight: 'bold',color:Colors.YELLOW_TEXT1}}>Note:</Text>The{' '}
        <Text style={{fontWeight: 'bold',color:Colors.YELLOW_TEXT1}}>car value</Text> range shown is a
        guide, and is subject to approval from the insurance company.{' '}
        <Text style={{fontWeight: 'bold',color:Colors.YELLOW_TEXT1}}>Final premium</Text> may vary based
        on the car value approved by the chosen insurer.
      </Text>
    </View>
  );
};

export default NoteBanner;
