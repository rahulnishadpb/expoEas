import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Image, StyleSheet } from 'react-native';
import Icons from '../../../../utilities/Icons';
import ParseHTML from '../../../../common/html/ParseHTML';

const RadioDropDown = ({
  option,
  onChange,
  selectedOption,
  handleChange,
  IdvError,
  IdvErrorMsg,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const isOpen = selectedOption === 'IDV?';

  const handleTextChange = (text) => {
    // Remove all non-numeric characters
    let numericText = text.replace(/[^0-9]/g, '');

    // Format with commas for display
    const formattedText = numericText.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,');
    setInputValue(formattedText);

    // Calculate 85% of the numeric value
    if (numericText) {
      const numericValue = parseInt(numericText, 10);
      const calculatedValue = Math.floor(numericValue * 0.85);
      onChange(calculatedValue, 'idvNumberDropDown');
    } else {
      onChange('', 'idvNumberDropDown');
    }
  };

  const handleToggle = () => {
    handleChange('IDV?');
    // Reset focus when accordion closes
    if (isOpen) {
      setIsFocused(false);
    }
  };

  // Determine if label should float
  const shouldFloat = isFocused || (inputValue && inputValue.length > 0);

  const numericValue = inputValue.replace(/,/g, '');
  const calculatedIdv = numericValue ? Math.floor(parseInt(numericValue, 10) * 0.85) : 0;
  const formattedIdv = calculatedIdv.toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,');

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.accordionHeader}
        onPress={handleToggle}
        activeOpacity={0.7}
      >
        <Text style={styles.headerText}>{option?.name}</Text>
        <Image
          source={Icons.IC_DOWNARROW}
          style={[styles.arrowIcon, isOpen && styles.arrowIconRotated]}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {isOpen && (
        <View style={styles.accordionContent}>
          {option.info && (
            <ParseHTML
              htmlContent={option.info}
              baseFontStyle={styles.infoText}
            />
          )}

          <View style={styles.formField}>
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                value={inputValue}
                onChangeText={handleTextChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />
              {option.inputLabel && (
                <Text
                  style={[
                    styles.inputLabel,
                    shouldFloat && styles.inputLabelFloating,
                    shouldFloat && styles.inputLabelBlue,
                  ]}
                >
                  {option.inputLabel}
                </Text>
              )}
            </View>
            {IdvError && <Text style={styles.errorText}>{IdvErrorMsg}</Text>}
          </View>

          {inputValue && !IdvError && (
            <Text style={styles.updateText}>
              Your Current IDV will be updated to {formattedIdv}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};


export default RadioDropDown;


const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  headerText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  arrowIcon: {
    width: 20,
    height: 20,
    marginLeft: 8,
  },
  arrowIconRotated: {
    transform: [{ rotate: '180deg' }],
  },
  accordionContent: {
    paddingTop: 16,
    paddingHorizontal: 10,
  },
  infoText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
    marginBottom: 16,
  },
  formField: {
    // marginBottom: 16,
  },
  inputGroup: {
    position: 'relative',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    paddingTop: 16,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FFF',
    minHeight: 50,
    marginTop: 10,
  },
  inputLabel: {
    position: 'absolute',
    top: 25,
    left: 12,
    fontSize: 14,
    color: '#999',
    backgroundColor: 'transparent',
    paddingHorizontal: 4,
    pointerEvents: 'none',
    transition: 'all 0.2s ease',
  },
  inputLabelFloating: {
    top: 4,
    left: 12,
    fontSize: 12,
    backgroundColor: '#FFF',
  },
  inputLabelBlue: {
    color: '#1976d2',
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    marginTop: 6,
  },
  updateText: {
    fontSize: 12,
    color: '#007bff',
    marginTop: 8,
    fontWeight: '500',
  },
});

