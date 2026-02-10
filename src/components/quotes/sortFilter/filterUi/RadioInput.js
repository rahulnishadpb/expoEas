import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import ParseHTML from '../../../../common/html/ParseHTML';

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  labelTitle: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioButtonSelected: {
    borderColor: '#007bff',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#007bff',
  },
  inputGroup: {
    marginTop: 12,
    paddingHorizontal: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FFF',
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    marginTop: 6,
    paddingHorizontal: 8,
  },
});

const RadioInput = ({
  option,
  index,
  idvValue,
  onChange,
  selectedOption,
  handleChange,
  currentValue,
  IdvError,
  IdvErrorMsg,
  maxLength,
}) => {
  const [inputValue, setInputValue] = useState(
    currentValue ? Math.floor(currentValue).toLocaleString() : ''
  );

  let optionName = option?.name;

  if (option.id == 2 && idvValue?.recommendedIdv) {
    optionName = `${optionName} (${idvValue?.recommendedIdv?.name})`;
  }

  const isSelected = selectedOption === optionName;
  const showInput = selectedOption === 'Choose Your Car Value' && index === 0;

  const handleTextChange = (text) => {
    // Remove all non-numeric characters first
    let numericText = text.replace(/[^0-9]/g, '');

    // Limit length
    if (numericText.length > maxLength) {
      numericText = numericText.slice(0, maxLength);
    }

    // Format with commas for display
    const formattedText = numericText.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,');
    setInputValue(formattedText);

    // Convert to number and call onChange
    if (numericText) {
      const numValue = parseInt(numericText, 10);
      onChange(numValue, 'idvNumber');
    } else {
      onChange('', 'idvNumber');
    }
  };

  const handleRadioPress = () => {
    handleChange(optionName);
  };

  React.useEffect(() => {
    if (currentValue) {
      setInputValue(Math.floor(currentValue).toLocaleString());
    } else if (!currentValue && showInput) {
      setInputValue('');
    }
  }, [currentValue, showInput]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.labelContainer}
        onPress={handleRadioPress}
        activeOpacity={0.7}
      >
        <View style={styles.labelTitle}>
          <ParseHTML
            htmlContent={optionName}
            baseFontStyle={{ fontSize: 14, color: '#333' }}
          />
        </View>
        <View style={styles.radioContainer}>
          <View style={[styles.radioButton, isSelected && styles.radioButtonSelected]}>
            {isSelected && <View style={styles.radioButtonInner} />}
          </View>
        </View>
      </TouchableOpacity>

      {showInput && (
        <View style={styles.inputGroup}>
          <TextInput
            style={styles.textInput}
            placeholder="Enter Car Value"
            keyboardType="numeric"
            value={inputValue}
            onChangeText={handleTextChange}
            maxLength={maxLength * 2} // Account for commas in display
          />
          {IdvError && <Text style={styles.errorText}>{IdvErrorMsg}</Text>}
        </View>
      )}
    </View>
  );
};

export default RadioInput;
