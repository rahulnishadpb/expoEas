import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Checkbox2 = (props) => {
    const { field, onChange } = props;
    const { value = [], fieldId, attributes, options } = field;

    const handleChange = (option) => {
        const isSelected = !!value && value.some((selectedOption) => selectedOption.id === option.id);
        if (!isSelected) {
            const updatedValue = [...value, option];
            onChange(updatedValue, fieldId);
        } else {
            onChange(
                value.filter((v) => v.id !== option.id),
                fieldId
            );
        }
    };

    const renderItem = ({ item }) => {
        const isSelected = !!value && value.some((selectedOption) => selectedOption.id === item.id);
        
        return (
            <TouchableOpacity 
                style={styles.diseaseItem} 
                onPress={() => handleChange(item)}
                activeOpacity={0.7}
            >
                <View style={styles.checkboxWrap}>
                    <View style={[styles.checkboxItem, isSelected && styles.checkboxItemSelected]}>
                        {isSelected && <Icon name="check" size={14} color="#FFFFFF" />}
                    </View>
                    <Text style={styles.checkboxLabel}>{item.name}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <FlatList
            data={options}
            renderItem={renderItem}
            keyExtractor={(item, index) => item.id?.toString() || index.toString()}
            style={styles.diseaseUl}
            contentContainerStyle={styles.diseaseUlContent}
        />
    );
};

const styles = StyleSheet.create({
    diseaseUl: {
        flex: 1,
    },
    diseaseUlContent: {
        paddingVertical: 8,
    },
    diseaseItem: {
        paddingVertical: 8,
        paddingHorizontal: 4,
    },
    checkboxWrap: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkboxItem: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#CCCCCC',
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    checkboxItemSelected: {
        backgroundColor: '#2196F3',
        borderColor: '#2196F3',
    },
    checkboxLabel: {
        fontSize: 14,
        color: '#333333',
        flex: 1,
    },
});

export default Checkbox2;
