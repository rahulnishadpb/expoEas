import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import ErrorMsg from './ErrorMsg';
import ValidationUtils from '../../../../../utilities/ValidationUtils';

function Radio(props) {
    const { field, onChange } = props;
    const { value, fieldId, error, attributes, options, fieldType } = field;

    const handleChange = (option) => {
        onChange(option, fieldId);
    }

    const isChecked = [ValidationUtils.checkValueExists(value?.id) ? value.id : value];

    return (
        <View style={styles.container}>
            {options?.map((data) => {
                const isSelected = isChecked?.includes(data.id) || false;
                return (
                    <TouchableOpacity
                        key={data.id}
                        style={[styles.radioItem, isSelected && styles.radioItemActive]}
                        onPress={() => handleChange(data)}
                        activeOpacity={0.7}
                    >
                        <View style={[styles.radioButton, isSelected && styles.radioButtonSelected]}>
                            {isSelected && <View style={styles.radioButtonInner} />}
                        </View>
                        <Text style={[styles.radioLabel, isSelected && styles.radioLabelActive]}>
                            {data.name}
                        </Text>
                    </TouchableOpacity>
                );
            })}
            {error && <ErrorMsg error={error} />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 8,
    },
    radioItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginVertical: 2,
        borderRadius: 8,
        backgroundColor: '#f8f9fa',
    },
    radioItemActive: {
        backgroundColor: '#e3f2fd',
        borderColor: '#2196f3',
        borderWidth: 1,
    },
    radioButton: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#ccc',
        marginRight: 12,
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
    radioLabel: {
        fontSize: 16,
        color: '#333',
        flex: 1,
    },
    radioLabelActive: {
        color: '#2196f3',
        fontWeight: '500',
    },
});

export default Radio;
