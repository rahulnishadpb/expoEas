import React from 'react';
import {View, Text} from 'react-native';

const RenderRow = React.memo(({name, value, from = false, style}) => {
  return (
    <View style={from ? style.row2 : style.row}>
      <Text style={style.text2}>{name}</Text>
      <Text numberOfLines={2} style={style.text1}>
        {value}
      </Text>
    </View>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.name === nextProps.name &&
    prevProps.value === nextProps.value &&
    prevProps.from === nextProps.from
  );
});

RenderRow.displayName = 'RenderRow';

export default RenderRow;

