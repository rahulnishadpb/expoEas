import React, { useEffect, useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import { calWidth } from '../../../utils/formHelpers';
import { styles } from './style';

const sliderInputRanges = [
    { min: 1000, max: 3000, snapValue: 2000 },
    { min: 3000, max: 5000, snapValue: 4000 },
    { min: 5000, max: 8000, snapValue: 6500 },
    { min: 8000, max: 10000, snapValue: 9000 },
    { min: 10000, max: 15000, snapValue: 12500 },
    { min: 15000, max: 20000, snapValue: 17500 },
];

const CustomInputWithSlider_v2 = ({
    fieldHeading = "",
    label,
    fieldId,
    fieldIdx,
    attributes = {},
    value = "",
    error,
    name = "",
    onChange,
    validations
}) => {
    const {
        type = "text",
        placeholder = "",
        required = false,
        maxLength = 70,
        readOnly = false,
        disabled = false,
        width = "100%",
    } = attributes;

    const firstRender = useRef(false);
    const numberOfRanges = sliderInputRanges.length;

    const range = validations?.find((element) => element.type == 'range') || { min: 1000, max: 100000 }
    const sliderRange = { min: 0, max: 100 }

    const [inputValue, setInputValue] = useState(0);
    const [sliderValue, setSliderValue] = useState(0);
    const [percentageRanges, setPercentageRanges] = useState({})

    useEffect(() => {
        calculateRangePercentages()
    }, [])

    useEffect(() => {
        if (value && value !== inputValue) {
            setInputValue(value);
            updateSliderFromValue(value);
        }
    }, [value]);

    useEffect(() => {
        let timer;
        if (firstRender && firstRender.current) {
            timer = setTimeout(() => {
                onChange(inputValue, fieldId, fieldIdx);
            }, 400);
        }
        firstRender.current = true;
        return () => {
            clearTimeout(timer);
        };
    }, [inputValue]);

    const calculateRangePercentages = () => {
        const percentageRanges = {}
        for (let i = 0; i <= numberOfRanges - 1; i++) {
            const value = Math.round(100 * i / numberOfRanges)
            percentageRanges[value] = sliderInputRanges[i]
        }
        percentageRanges[100] = {
            min: sliderInputRanges[numberOfRanges - 1].max,
            max: sliderInputRanges[numberOfRanges - 1].max,
            snapValue: sliderInputRanges[numberOfRanges - 1].max
        }
        setPercentageRanges(percentageRanges)
    }

    const updateSliderFromValue = (value) => {
        const keys = Object.keys(percentageRanges).map(item => parseInt(item))
        const closestKey = keys.reduce((prev, curr) => {
            return (Math.abs(percentageRanges[curr].snapValue - value) < Math.abs(percentageRanges[prev].snapValue - value) ? curr : prev);
        });
        setSliderValue(closestKey);
    }

    const handleSliderChange = (newValue) => {
        setSliderValue(newValue);
        const keys = Object.keys(percentageRanges).map(item => parseInt(item))
        const closestKey = keys.reduce((prev, curr) => {
            return (Math.abs(curr - newValue) < Math.abs(prev - newValue) ? curr : prev);
        });
        const selectedRange = percentageRanges[closestKey];
        setInputValue(selectedRange.snapValue);
    }

    const handleInputChange = (text) => {
        if (text) {
            let value = parseInt(text);
            const keys = Object.keys(percentageRanges).map(item => parseInt(item))
            const closestKey = keys.reduce((prev, curr) => {
                return (Math.abs(percentageRanges[curr].snapValue - value) < Math.abs(percentageRanges[prev].snapValue - value) ? curr : prev);
            });
            setSliderValue(closestKey);
            setInputValue(value);
        } else {
            setInputValue(0);
            setSliderValue(0);
        }
    }

    const getInputStyle = () => {
        if (error?.errorMessage) {
            return [styles.textInput, styles.errorBorder];
        } else if (!error?.errorMessage && inputValue) {
            return [styles.textInput, styles.successBorder];
        }
        return styles.textInput;
    };

    return (
        <View style={[styles.container, calWidth(width)]}>
            {fieldHeading && (
                <Text style={styles.fieldHeading}>{fieldHeading}</Text>
            )}
            
            <View style={styles.inputContainer}>
                <TextInput
                    style={getInputStyle()}
                    value={inputValue.toString()}
                    onChangeText={handleInputChange}
                    placeholder={placeholder}
                    keyboardType="numeric"
                    editable={!disabled && !readOnly}
                />
            </View>

            <View style={styles.sliderContainer}>
                <Slider
                    style={styles.slider}
                    minimumValue={sliderRange.min}
                    maximumValue={sliderRange.max}
                    value={sliderValue}
                    onValueChange={handleSliderChange}
                    disabled={disabled}
                    minimumTrackTintColor="#0065ff"
                    maximumTrackTintColor="#ddd"
                    thumbStyle={styles.sliderThumb}
                />
                
                <View style={styles.rangeLabels}>
                    {sliderInputRanges.map((range, index) => (
                        <Text key={index} style={styles.rangeLabel}>
                            {range.min.toLocaleString()}
                        </Text>
                    ))}
                    <Text style={styles.rangeLabel}>
                        {sliderInputRanges[sliderInputRanges.length - 1].max.toLocaleString()}+
                    </Text>
                </View>
            </View>

            {error?.errorMessage && (
                <Text style={styles.errorText}>{error.errorMessage}</Text>
            )}
        </View>
    );
};

export default CustomInputWithSlider_v2;
