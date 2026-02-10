import { debounce } from 'lodash';
import React, { useCallback, useEffect, useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import ErrorMsg from '../../../../../errorMsg/ErrorMsg';
import Tooltip from '../../../../../tooltip/Tooltip';
import OptionalTag from '../../../../../optionalTag/OptionalTag';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import CustomTextInput from '../../../../../../../../../../common/v2/fields/customTextInput/CustomTextInput';
import createStyles from './style';

const Input = ({ field, handleChange, value, error, oldValue }) => {
  const styles = useMemo(() => createStyles(), []);
  
  const { label, fieldId, attributes, info, validations } = field;
  const { type, maxlength } = attributes;
  const [localValue, setLocalValue] = useState(value ?? '');

  const debouncedHandleChange = useCallback(
    debounce(handleChange, 0),
    [handleChange, value]
  );

  useEffect(() => {
    setLocalValue(value ?? '');
  }, [value]);

  function onChange(value) {
    if (maxlength) {
      value = value.slice(0, maxlength);
    }
    setLocalValue(value);
    debouncedHandleChange(value, fieldId);
  }

  let isRequired = validations?.filter((v) => v.type === 'required')?.length;

  return (
    <View>
      <View style={styles.inputContainer}>
        <CustomTextInput
          title={label}
          value={localValue.toString()}
          onChange={(localValue) => onChange(localValue)}
          placeholder={label}
          optional={!isRequired}
          isErrorProp={!!error}
          maxLength={maxlength ? maxlength : null}
          disabled={attributes.disabled}
          feildName = {fieldId}
        />
      </View>
      {
        error &&
        <View style={styles.errorContainer}>
          <ErrorMsg msg={error} />
        </View>
      }
      {
        oldValue &&
        <TouchableOpacity onPress={() => handleChange(oldValue, fieldId)} style={styles.oldValueContainer}>
          <Text style={styles.oldValueLabel}>Last value:</Text>
          <Text style={styles.oldValueText}>{`${oldValue}`}</Text>
        </TouchableOpacity>
      }
    </View>
  );
};

export default Input;
