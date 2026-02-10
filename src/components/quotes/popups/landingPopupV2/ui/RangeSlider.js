import React, { useEffect, memo } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import ErrorMsg from './ErrorMsg';
import { styles } from './RangeSliderStyles';

const RangeSlider = memo((props) => {
  const { label, value, fieldId, onChange, sliderRange, error, option, setSliderRange } = props;
  const { step = 1, min = 0, max = 100 } = sliderRange || {};

  useEffect(() => {
      if (!!option.length && fieldId && fieldId === 'investmentTerm') {
        setSliderRange(option, fieldId);
      }
    },
    [fieldId, option, setSliderRange]
  );

  // Ensure step is a valid number
  const validStep = isNaN(step) || step <= 0 ? 1 : Number(step);
  const validMin = isNaN(min) ? 0 : Number(min);
  const validMax = isNaN(max) ? 100 : Number(max);
  const validValue = isNaN(value) ? validMin : Number(value);

  function getValue( type ) {
    if (type === 'increment') {
      return validValue + validStep;
    } else if (type === 'decrement') {
      return validValue - validStep;
    }
  }

  return (
    <View style={styles.rangeContainer}>
      <View style={styles.rangeHead}>
        <Text style={styles.title}>
          {label}
        </Text>
        <TextInput
          style={styles.numberInput}
          value={validValue?.toString() || ''}
          onChangeText={(text) => onChange(text, fieldId)}
          keyboardType="numeric"
          placeholder="Enter value"
        />
        {!!error && <ErrorMsg error={error}/>}
      </View>
      
      <View style={styles.rangeWrapper}>
        <TouchableOpacity
          style={[
            styles.navButton,
            (validValue <= validMin || !validValue) && styles.navButtonDisabled
          ]}
          disabled={validValue <= validMin || !validValue}
          onPress={() => onChange(getValue('decrement'), fieldId)}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.navButtonText,
            (validValue <= validMin || !validValue) && styles.navButtonTextDisabled
          ]}>-</Text>
        </TouchableOpacity>
        
        <View style={styles.rangeInputContainer}>
          <View style={styles.sliderTrack}>
            <View 
              style={[
                styles.sliderProgress,
                { 
                  width: `${Math.max(0, Math.min((validValue - validMin) / (validMax - validMin), 1)) * 100}%` 
                }
              ]}
            />
            {validStep > 0 && validMax > validMin ? (
              <Slider
                style={styles.slider}
                minimumValue={validMin}
                maximumValue={validMax}
                value={validValue}
                step={validStep}
                onValueChange={(val) => onChange(Number(val), fieldId)}
                minimumTrackTintColor="#007bff"
                maximumTrackTintColor="#e0e0e0"
                thumbStyle={styles.sliderThumb}
              />
            ) : null}
          </View>
        </View>
        
        <TouchableOpacity
          style={[
            styles.navButton,
            validValue >= validMax && styles.navButtonDisabled
          ]}
          disabled={validValue >= validMax}
          onPress={() => onChange(getValue('increment'), fieldId)}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.navButtonText,
            validValue >= validMax && styles.navButtonTextDisabled
          ]}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});

export default RangeSlider;
