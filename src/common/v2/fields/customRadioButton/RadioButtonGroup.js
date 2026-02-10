import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {Text, View} from 'react-native';

import CustomRadioButton from './CustomRadioButton';
import createStyles from './style';
import getColors from '../../../../utilities/Color';

const RadioButtonGroup = ({
  title = '',
  options = [],
  value = '',
  onChange = () => {},
  disabled = false,
  errorMessageProp = '',
  isErrorProp = false,
}) => {
  const [selectedValue, setSelectedValue] = useState(null);
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  
  useEffect(() => {
    const newValue =
      value && typeof value === 'object' && 'id' in value ? value.id : value;
    setSelectedValue(newValue);
  }, [value]);

  const handleValueChange = useCallback((option) => {
    setSelectedValue(option.id);
    onChange(option);
  }, [onChange]);

  return (
    <View style={style.container}>
      {title ? (
        <Text
          style={[
            style.radioGroupLabel,
            isErrorProp && style.radioGroupLabelError,
            disabled && style.radioGroupLabelDisabled,
          ]}>
          {title}
        </Text>
      ) : null}

      <View style={style.optionsContainer}>
        {options.map((option, index) => (
          <CustomRadioButton
            key={option.id || `option-${index}`}
            title={option.name}
            value={option.id}
            isSelected={selectedValue === option.id}
            onPress={() => handleValueChange(option)}
            disabled={disabled}
            errorMessageProp={errorMessageProp}
            isErrorProp={isErrorProp}
          />
        ))}
      </View>

      {!!errorMessageProp && isErrorProp && (
        <Text style={style.errorMessage}>{errorMessageProp}</Text>
      )}
    </View>
  );
};

export default React.memo(RadioButtonGroup);
