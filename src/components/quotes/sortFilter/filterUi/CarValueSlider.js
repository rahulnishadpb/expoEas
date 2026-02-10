import React, { useRef, useState, useCallback, useEffect, useMemo } from 'react';
import { View, Text } from 'react-native';
import Slider from '@react-native-community/slider';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import styles from './CarValueSliderStyle';

const CarValueSlider = ({ filter, idvValue, onChange }) => {
  const { idvSlider } = idvValue || {};

  const filterCarValue = useMemo(() => {
    return filter.find((item) => item?.filterSortMasterId == 5) || {};
  }, [filter]);

  const min = useMemo(() => idvSlider?.[0], [idvSlider]);
  const max = useMemo(() => idvSlider?.[idvSlider?.length - 1], [idvSlider]);

  const currentValue = useMemo(() => {
    return ValidationUtils.checkValueExists(filterCarValue?.values?.[0])
      ? Number(filterCarValue?.values?.[0])
      : max?.id;
  }, [filterCarValue?.values, max?.id]);

  // Local state for visual feedback during dragging (without triggering parent updates)
  const [localValue, setLocalValue] = useState(currentValue);

  // Update local value when currentValue changes from props
  useEffect(() => {
    setLocalValue(currentValue);
  }, [currentValue]);

  const percent = useMemo(() => {
    const value = localValue;
    if (value > 1 && min?.id && max?.id) {
      const tempPercent = ((value - min?.id) / (max?.id - min?.id)) * 100;
      if (tempPercent > 0) {
        return Math.max(0, Math.min(tempPercent, 100));
      }
    }
    return 0;
  }, [localValue, min?.id, max?.id]);

  // Debounce timer ref
  const debounceTimerRef = useRef(null);
  const lastUpdateValueRef = useRef(null);

  // Debounced onChange function
  const debouncedOnChange = useCallback((value) => {
    const numValue = Number(value);

    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Set new timer - update parent after 300ms of no changes
    debounceTimerRef.current = setTimeout(() => {
      // Prevent duplicate updates
      if (lastUpdateValueRef.current !== numValue) {
        lastUpdateValueRef.current = numValue;
        onChange(numValue);
      }
      debounceTimerRef.current = null;
    }, 300);
  }, [onChange]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  // Handle value change during sliding (visual + debounced parent update)
  const handleValueChange = useCallback((value) => {
    const numValue = Number(value);
    setLocalValue(numValue);
    // Trigger debounced parent update
    debouncedOnChange(numValue);
  }, [debouncedOnChange]);

  // Ensure final value is updated when user finishes sliding
  const handleSlidingComplete = useCallback((value) => {
    const numValue = Number(value);
    // Clear any pending debounce
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    // Immediately update parent with final value
    if (lastUpdateValueRef.current !== numValue) {
      lastUpdateValueRef.current = numValue;
      onChange(numValue);
    }
  }, [onChange]);

  return (
    <>
      <View style={styles.progressTitle}>
        <Text style={styles.titleText}>Min</Text>
        <Text style={styles.titleText}>Max</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.fillSlider, { width: `${percent}%` }]} />
          <Slider
            style={styles.slider}
            minimumValue={min?.id || 0}
            maximumValue={max?.id || 100}
            value={localValue}
            step={1}
            onValueChange={handleValueChange}
            onSlidingComplete={handleSlidingComplete}
            minimumTrackTintColor="#007bff"
            maximumTrackTintColor="#e0e0e0"
            thumbTintColor="#007bff"
          />
        </View>
      </View>

      <View style={[styles.progressTitle, styles.valueTitle]}>
        <Text style={styles.valueText}>{min?.name || ''}</Text>
        <Text style={styles.valueText}>{max?.name || ''}</Text>
      </View>
    </>
  );
};

export default React.memo(CarValueSlider);
