import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';
const FiltersCheckBox = ({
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

  const handleCheckboxToggle = () => {
    getValue(!isSelected);
    setSelection(!isSelected);
  };

  return (
    <TouchableOpacity
      style={
        countryProductId == 3
          ? style.checkboxHealthContainer
          : style.checkboxContainer
      }
      onPress={handleCheckboxToggle}>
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
      {props.children ? (
        <View style={[style.labelHealth, {width: '100%'}]}>
          {props.children}
        </View>
      ) : (
        label && (
          <Text
            style={
              url
                ? style.labelWithImg
                : countryProductId == 3
                ? style.labelHealth
                : style.label
            }>
            {label}
          </Text>
        )
      )}
      {url && (
        <Image
          resizeMode="contain"
          style={{height: 35, width: 90, maxWidth: '25%'}}
          source={{uri: url}}
        />
      )}
    </TouchableOpacity>
  );
};
export default FiltersCheckBox;
