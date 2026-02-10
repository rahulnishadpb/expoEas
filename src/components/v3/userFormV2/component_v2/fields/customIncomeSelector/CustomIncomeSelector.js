import React, {useEffect, useRef, useState} from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { styles } from "./style";

const CustomIncomeSelector = ({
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

    const incomeRanges = [
        { range: "1k - 3k", value: 2000 },
        { range: "3k - 5k", value: 4000 },
        { range: "5k - 8k", value: 6500 },
        { range: "8k - 10k", value: 9000 },
        { range: "10k - 15k", value: 12500 },
        { range: "15k - 20k", value: 17500 },
        { range: "20k+", value: 21000 },
    ];

    const [selectedValue, setSelectedValue] = useState("");
    const [inputValue, setInputValue] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    const firstRender = useRef(false);
    const inputRef = useRef(null);

    const range = validations?.find((element) => element.type === 'range') || { min: 1000, max: 100000 }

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

    useEffect(() => {
        if (value && value !== inputValue) {
            handleInputChange(value);
        }
    }, [value]);

    const handleBlockClick = (value) => {
        setSelectedValue(value);
        setInputValue(value);
    };

    const handleInputChange = (newValue) => {
        // Handle empty input
        if (!newValue || newValue === "") {
            setInputValue("");
            setSelectedValue("");
            return;
        }

        const parsedValue = parseInt(newValue, 10);
        
        // Handle invalid number input
        if (isNaN(parsedValue)) {
            return;
        }

        // Set input value with max limit
        if (parsedValue > range.max) {
            setInputValue(range.max);
        } else {
            setInputValue(parsedValue);
        }

        // Clear selection if value is too low
        if (parsedValue < 1000) {
            setSelectedValue("");
            return;
        }

        // Find matching income range block
        const selectedBlock = incomeRanges.find(({ value }, index) => {
            if (index === 0) {
                return parsedValue <= 3000;
            } else if (index === incomeRanges.length - 1) {
                return parsedValue > 20000;
            } else {
                const prevValue = incomeRanges[index - 1].value;
                return parsedValue > prevValue && parsedValue <= incomeRanges[index].value;
            }
        });

        setSelectedValue(selectedBlock ? selectedBlock.value : "");
    };

    const handleClick = () => {
        if (inputRef && inputRef.current) inputRef.current.focus();
    };

    const getInputStyle = () => {
        const baseStyle = [styles.textInput];
        
        return baseStyle;
    };

    return (
        <View style={styles.incomeSection}>
            <View style={styles.inputWrapper}>
                <View style={styles.horizontalContainer}>
                    <Text style={[styles.label]}>
                        {label}
                    </Text>
                    <TextInput
                        ref={inputRef}
                        style={getInputStyle()}
                        value={inputValue === "" ? "" : inputValue.toString()}
                        onChangeText={handleInputChange}
                        placeholder="Dirham"
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                        editable={!disabled && !readOnly}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                    />
                </View>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rangesContainer}>
                {incomeRanges.map((incomeRange, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[
                            styles.incomeBlock,
                            selectedValue === incomeRange.value && styles.selectedIncomeBlock
                        ]}
                        onPress={() => handleBlockClick(incomeRange.value)}
                    >
                        <Text style={[
                            styles.incomeRangeText,
                            selectedValue === incomeRange.value && styles.selectedIncomeRangeText
                        ]}>
                            {incomeRange.range}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {error?.errorMessage && (
                <Text style={styles.errorText}>{error.errorMessage}</Text>
            )}
        </View>
    );
};

export default CustomIncomeSelector;
