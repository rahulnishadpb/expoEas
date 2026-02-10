import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';

const Select = props => {
  const {
    detailsSection,
    selectText,
    viewStyle,
    optionCard,
    selectedCard,
    iconImg,
    optionText,
    selectedTextStyle,
  } = props.commonStyle || {};
  const {field, onChange} = props || {};

   const isOptional =
    field?.attributes?.required === false || field?.attributes?.optional === true;

  return (
    <>
      <View style={detailsSection}>
        <Text style={selectText}>   {field?.label}
          {isOptional ? ' (Optional)' : ''}</Text>
      </View>
      <View style={viewStyle}>
        {field?.options?.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[optionCard, field?.value === option.id && selectedCard]}
            onPress={() => onChange(option.id)}>
            <Image
              resizeMode="contain"
              style={iconImg}
              source={{uri: option.imageUri}}
            />
            <Text
              style={[
                optionText,
                field?.value === option.id && selectedTextStyle,
              ]}>
              {option.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
};

export default Select;
