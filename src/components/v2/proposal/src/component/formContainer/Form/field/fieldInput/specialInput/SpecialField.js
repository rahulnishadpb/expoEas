import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import ErrorMsg from '../../../../../errorMsg/ErrorMsg';
import OptionalTag from '../../../../../optionalTag/OptionalTag';
import Tooltip from '../../../../../tooltip/Tooltip';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import CustomTextInput from '../../../../../../../../../../common/v2/fields/customTextInput/CustomTextInput';
import createStyles from './style';

function SpecialInput({ field, handleChange, value, error, oldValue }) {
  const styles = useMemo(() => createStyles(), []);
  
  const { label, fieldId, attributes, info, validations } = field;
  const { type, maxlength } = attributes

  function onChange(value) {

    if (maxlength) value = value.slice(0, maxlength);

    if (type === 'emiratesId'
      || type === 'sponsorEmiratesId'
      || type === 'comma'
    ) {
      // removing all non-numeric characters
      value = value.replace(/[^0-9]/g, '')
    }
    handleChange(value, fieldId);
  }
  let isRequired = validations?.filter((v) => v.type === 'required')?.length;


  return (
    <View style={styles.container}>
      <View>
        <CustomTextInput
          title={label}
          value={value}
          onChange={onChange}
          placeholder={label}
          maxLength={maxlength}
          optional={!isRequired} 
          feildName = {fieldId}
        />
      </View>
      {error && <View style={styles.errorContainer}><ErrorMsg msg={error} /></View>}
      {
        oldValue &&
        <TouchableOpacity onPress={() => handleChange(oldValue, fieldId)} style={styles.oldValueContainer}>
          <Text style={styles.oldValueLabel}>Last value:</Text>
          <Text style={styles.oldValueText}>{`${oldValue}`}</Text>
        </TouchableOpacity>
      }
    </View>
  )
}

export default SpecialInput;
