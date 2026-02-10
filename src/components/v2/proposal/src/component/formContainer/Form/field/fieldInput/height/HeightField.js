import React, { useCallback, useState, useEffect, useMemo } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { debounce } from 'lodash';
import { useSelector } from 'react-redux';
import createStyles from './style';
import getColors from '../../../../../../../../../../utilities/Color';

function HeightField({ field, handleChange, value, error, oldValue }) {
  const { label, fieldId, attributes, info, validations } = field;
  const { type, maxlength } = attributes;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const styles = useMemo(() => createStyles(), []);

  const [localValue, setLocalValue] = useState(value ?? '');
  const [isFocused, setIsFocused] = useState(false);
  const [labelAnim] = useState(new Animated.Value(value ? 1 : 0));

  const isRequired = validations?.some((v) => v.type === 'required');
  const Colors = getColors();

  const debouncedHandleChange = useCallback(debounce(handleChange, 300), [handleChange]);

  useEffect(() => {
    Animated.timing(labelAnim, {
      toValue: isFocused || localValue ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [isFocused, localValue]);

  const handleInputChange = (text) => {
    let cleaned = text.replace(/[^0-9]/g, '').slice(0, maxlength);
    setLocalValue(cleaned);
    debouncedHandleChange(cleaned, fieldId);
  };

  const convertCmToInches = (cm = 0) => {
    const realFeet = (cm * 0.3937) / 12;
    const feet = Math.floor(realFeet);
    const inches = Math.round((realFeet - feet) * 12);
    return `${feet} ft ${inches} in`;
  };

  const labelStyle = {
    position: 'absolute',
    left: 10,
    top: labelAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [18, -10],
    }),
    fontSize: labelAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
    color: error ? styles.errorText.color : styles.optional.color,
    backgroundColor: styles.inputWrapper.backgroundColor,
    paddingHorizontal: 4,
  };


  return (
    <View style={styles.container}>
      <View style={[styles.inputWrapper, error && styles.errorBorder, isFocused && {borderColor: Colors.BLUE_D1}]}>
        <Animated.Text style={[labelStyle, (isFocused ? {color: Colors.BLUE_D1}: {color : Colors.BLACK1})]}>
          <Text style={styles.labelText}>{label}</Text>{!isRequired && <Text style={styles.optional}> (Optional)</Text>}
        </Animated.Text>

        <TextInput
          style={[styles.input, value ? styles.inputValid : null]}
          keyboardType="numeric"
          value={localValue.toString()}
          onChangeText={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {localValue ? (
          <View style={styles.rightAddon}>
            <Text style={styles.heightText}>{convertCmToInches(localValue)}</Text>
          </View>
        ) : null}
      </View>

      {!!error && <Text style={styles.errorText}>{error}</Text>}

      {oldValue && (
        <TouchableOpacity onPress={() => handleChange(oldValue, fieldId)}>
          <Text style={styles.oldValueText}>
            Last value: <Text style={styles.oldValueBold}>{oldValue}</Text>
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default HeightField;
