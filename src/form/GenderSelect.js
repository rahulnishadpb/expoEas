import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import getColors from '../utilities/Color';
import {margin, padding} from '../utilities/Style';

const GenderSelect = props => {
  const {field, onChange, commonStyle = {}} = props;
  const Colors = getColors();
  const styles = createStyles(Colors);

  const isOptional =
    field?.attributes?.required === false ||
    field?.attributes?.optional === true;

  return (
    <View style={[styles.container, commonStyle.container]}>
      <View style={styles.labelContainer}>
        <Text style={[styles.label, commonStyle.label]}>
          {field?.label}
          {isOptional ? ' (Optional)' : ''}
        </Text>
      </View>
      <View style={[styles.optionsContainer, commonStyle.optionsContainer]}>
        {field?.options?.map((option, index) => {
          const isSelected = field?.value === option.id;
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionCard,
                isSelected && styles.selectedCard,
                commonStyle.optionCard,
                isSelected && commonStyle.selectedCard,
              ]}
              onPress={() => onChange(option.id)}>
              <View style={styles.radioContainer}>
                <View
                  style={[
                    styles.radioOuter,
                    isSelected && styles.radioOuterSelected,
                  ]}>
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </View>
              <Text
                style={[
                  styles.optionText,
                  isSelected && styles.selectedText,
                  commonStyle.optionText,
                  isSelected && commonStyle.selectedText,
                ]}>
                {option.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const createStyles = Colors =>
  StyleSheet.create({
    container: {
      ...margin('1.5%', '4.5%', '1.5%', '4.5%'),
    },
    labelContainer: {
      marginBottom: 10,
    },
    label: {
      color: Colors.V2_Text,
      fontSize: 15,
      fontWeight: '400',
    },
    optionsContainer: {
      flexDirection: 'row',
      gap: 12,
    },
    optionCard: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      borderRadius: 10,
      paddingVertical: 12,
      paddingHorizontal: 20,
      backgroundColor: Colors.WHITE,
      minWidth: 100,
    },
    selectedCard: {
      borderColor: Colors.SELECT_BLUE,
      backgroundColor: Colors.LIGHT_BLUE_DR,
    },
    radioContainer: {
      marginRight: 10,
    },
    radioOuter: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: Colors.GRAY88 ,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioOuterSelected: {
      borderColor: Colors.SELECT_BLUE,
    },
    radioInner: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: Colors.SELECT_BLUE,
    },
    optionText: {
      fontSize: 14,
      color: Colors.V2_Text,
    },
    selectedText: {
      fontWeight: '600',
      color: Colors.SELECT_BLUE ,
    },
  });

export default GenderSelect;
