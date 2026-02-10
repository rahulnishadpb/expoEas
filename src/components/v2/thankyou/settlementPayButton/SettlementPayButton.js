import React, { useMemo } from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import createStyles from './style';

const SettlementPayButton = ({label, onPressHandler, ...props}) => {
  const style = useMemo(() => createStyles(), []);
 
  return (
    <View>
      <TouchableOpacity
        style={style.bottomPremiumButton}
        onPress={() => {
          onPressHandler();
        }}>
        <Text style={style.bottomPremiumButtonText}>{label}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SettlementPayButton;
