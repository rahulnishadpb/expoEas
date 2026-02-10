import React from 'react';
import {View, Text, TextInput} from 'react-native';

const Input = props => {
  const {labelText = null, mainContainer = null, inputStyle = null, inputField = null, inputContainer = null} =
    props.commonStyle;
  const {field, onChange, placeholderTextColor, value} = props;

  const isOptional =
    field?.attributes?.required === false || field?.attributes?.optional === true;

  // Filter input based on field type
  const handleTextChange = text => {
    let filteredText = text;
    
    // Only allow alphabets and spaces for name fields
    if (field?.fieldId === 'firstName' || field?.fieldId === 'lastName') {
      filteredText = text.replace(/[^a-zA-Z\s]/g, '');
    }
    
    onChange(filteredText);
  };

  return (
    <View style={inputField}>
      <View style={inputContainer}>
        <Text style={labelText}> {field?.label}
          {isOptional ? ' (Optional)' : ''}</Text>
      </View>
      <View style={mainContainer}>
        <TextInput
          placeholderTextColor={placeholderTextColor}
          placeholder={field?.placeholder}
          style={inputStyle}
          onChangeText={handleTextChange}
          value={field?.value}
          autoCapitalize={field?.attributes?.autoCapitalize || 'sentences'}
          multiline={field?.fieldId === 'comment' || field?.attributes?.multiline || false}
        />
      </View>
    </View>
  );
};

export default Input;
