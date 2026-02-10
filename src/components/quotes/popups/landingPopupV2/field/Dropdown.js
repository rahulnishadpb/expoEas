import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import ErrorMsg from '../ui/ErrorMsg';

const Dropdown = ({ field, onChange, value, options, error }) => {
    const { label, info, className } = field;
    const displayOptions = options || [];

    return (
        <View style={[styles.container, className && styles[className]]}>
            {/* Label / Subtitle */}
            {label && <Text style={styles.label}>{label}</Text>}

            {/* Info text if any */}
            {info && <Text style={styles.info}>{info}</Text>}

            <View style={styles.optionsContainer}>
                {displayOptions.map((opt, index) => {
                    const isSelected = value?.id === opt.id;
                    return (
                        <TouchableOpacity
                            key={opt.id || index}
                            style={[
                                styles.optionButton,
                                isSelected && styles.optionButtonSelected
                            ]}
                            onPress={() => onChange(opt, field.fieldId)}
                            activeOpacity={0.7}
                        >
                            <Text style={[
                                styles.optionText,
                                isSelected && styles.optionTextSelected
                            ]}>
                                {opt.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            {!!error && <ErrorMsg error={error} />}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingVertical: 10,
    },
    label: {
        fontSize: 18,
        fontWeight: '600',
        color: '#051837', // Dark blue/black from image
        textAlign: 'center',
        marginBottom: 20,
    },
    info: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 10,
    },
    optionsContainer: {
        width: '100%',
        gap: 12, // Gap between buttons
    },
    optionButton: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D1D5DB', // Light gray border
        borderRadius: 8,
        paddingVertical: 16,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12, // Fallback for gap
    },
    optionButtonSelected: {
        borderColor: '#051837', // Dark border when selected
        backgroundColor: '#F3F4F6', // Slight gray bg when selected
    },
    optionText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#051837', // Dark blue text
    },
    optionTextSelected: {
        fontWeight: '600',
    },
});

export default Dropdown;
