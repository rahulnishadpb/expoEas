import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { SvgUri } from 'react-native-svg';
import getColors from '../../../../../utilities/Color';

const RadioGroup = ({ name, options, value, onChange }) => {
    return (
        <View style={styles.radioGroup}>
            {options.map((option) => {
                const optionInputId = name + option.name;
                const isSelected = option.id.toString() == value || option.id.toString() == value?.id;
                return (
                    <TouchableOpacity
                        key={optionInputId}
                        style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}
                        onPress={() => {
                            onChange(option)
                        }}
                        activeOpacity={0.7}
                    >
                        {!!option.icon && (
                            <View style={styles.iconContainer}>
                                {option.icon.endsWith('.svg') ? (
                                    <SvgUri 
                                        uri={option.icon} 
                                        width={24}
                                        height={24}
                                    />
                                ) : (
                                    <Image 
                                        source={{ uri: option.icon }} 
                                        style={styles.optionIcon}
                                        resizeMode="contain"
                                    />
                                )}
                            </View>
                        )}
                        <Text style={[styles.radioLabel, isSelected && styles.radioLabelSelected]}>
                            {option.name}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    radioGroup: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 6,
    },
    radioOuter: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 25,
        backgroundColor: '#f5f5f5',
        borderWidth: 1,
        borderColor: '#e0e0e0',
        marginRight: 8,
        marginBottom: 4,
        minWidth: 80,
        justifyContent: 'center',
    },
    radioOuterSelected: {
        backgroundColor: '#e8f4fc',
        borderColor: '#2196f3',
    },
    radioButton: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#ccc',
        marginRight: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioButtonSelected: {
        borderColor: '#2196f3',
    },
    radioButtonInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#2196f3',
    },
    radioContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        marginRight: 6,
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    optionIcon: {
        width: 24,
        height: 24,
    },
    radioLabel: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
    radioLabelSelected: {
        color: '#2196f3',
        fontWeight: '600',
    },
});

export default RadioGroup;
