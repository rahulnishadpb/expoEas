import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import createStyles from './style';
const CheckBoxV2 = ({
  label = null,
  getValue = () => {},
  url = null,
  value = false,
  countryProductId = 17,
  isCircular = false,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [isSelected, setSelection] = useState(false);
  useEffect(() => {
    setSelection(value);
  }, [value]);

  return (
    <View style={style.checkboxContainer}>
      {isCircular ? (
        <View
          style={
            isSelected
              ? style.isCircularcheckboxChecked
              : style.isCircularcheckboxUnChecked
          }>
          {isSelected && <View style={style.dotMark} />}
        </View>
      ) : (
        <View
          style={isSelected ? style.checkboxChecked : style.checkboxUnchecked}>
          {isSelected && <Text style={style.checkmark}>✓</Text>}
        </View>
      )}
    </View>
  );
};
export default CheckBoxV2;
