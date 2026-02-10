import React from 'react';
import {View, Text, TextInput} from 'react-native';

const MobileInput = props => {
  const {labelText, mainContainer, inputStyle, inputField, inputContainer} =
    props.commonStyle;
  const {field, onChange, placeholderTextColor, value} = props;

  return (
    <View style={inputField}>
      <View style={inputContainer}>
        <Text style={labelText}>{field?.label}</Text>
      </View>
      <View style={mainContainer}>
        <TextInput
          placeholderTextColor={placeholderTextColor}
          placeholder={field?.placeholder}
          style={inputStyle}
          onChangeText={text => onChange(text)}
          value={field?.value}
        />
      </View>
    </View>
  );
};

export default MobileInput;
