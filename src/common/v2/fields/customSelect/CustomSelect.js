import React, {useMemo, useState, useEffect} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import createStyles from './Style';
import ValidationUtils from '../../../../utilities/ValidationUtils';

const CustomSelect = props => {
  const {field, onChange} = props || {};
  const style = useMemo(() => createStyles(), []);

  const [selectedCard, setSelectedCard] = useState(field?.value ?? null);

  // useEffect(() => {
  //   if (field?.value !== selectedCard) {
  //     setSelectedCard(field?.value);
  //   }
  // }, [field?.value]);

  useEffect(() => {
    let selectedId = ValidationUtils.checkValueExists(field?.value?.id)
      ? field?.value?.id
      : field?.value;

    let selectedObj = field?.options?.find(item => item?.id == selectedId);
    if (selectedObj) {
      setSelectedCard(selectedObj);
    }
  }, [field?.value, field?.options]);

  const handleSelect = id => {
    if (id !== selectedCard) {
      setSelectedCard(id);
      onChange(id);
    }
  };

  return (
    <View>
      <View style={style.detailsSection}>
        <Text style={style.selectText}>
          {`${field?.label}${
            !field?.attributes?.required ? ' (Optional)' : ''
          }`}
        </Text>
      </View>

      <View style={style.genderWrapper}>
        {field?.options?.map((option, index) => {
          const isSelected = selectedCard.id === option.id;
          return (
            <TouchableOpacity
              key={index}
              accessibilityRole="button"
              accessible={true}
              style={[
                style.optionCard,
                isSelected ? style.selectedCard : style.unselectedCard,
                index === 0 ? style.leftCard : style.rightCard,
              ]}
              onPress={() => handleSelect(option.id)}>
              {(isSelected ? option.activeImg : option.defaultImg) ? (
                <Image
                  source={{
                    uri: isSelected ? option.activeImg : option.defaultImg,
                  }}
                  resizeMode="contain"
                  style={[
                    style.iconImg,
                    isSelected ? style.iconSelected : style.iconUnselected,
                  ]}
                />
              ) : null}
              <Text
                style={[style.optionText, isSelected && style.selectedText]}>
                {option.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default CustomSelect;
