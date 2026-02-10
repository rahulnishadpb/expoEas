import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import withComparePlans from '../hoc/withComparePlans';
import styles from '../compare/AddToCompareStyle';

const HealthComparePlan = ({ handleCompare, quote, checked }) => {
    const checkboxStyle = styles['term--add-compare-blockCheckbox'];
    const checkboxOuterStyle = styles['term--add-compare-blockCheckboxOuter'];
    const textStyle = styles['term--add-compare-blockText'];
    const checkboxContainerStyle = [checkboxStyle, checked && { borderColor: '#0065ff', backgroundColor: '#0065ff' }];
    const containerStyle = [styles['term--add-compare-block'], styles.compareAddSection];

    return (
        <View style={containerStyle}>
            <TouchableOpacity
                style={checkboxOuterStyle}
                onPress={() => handleCompare(quote)}
                activeOpacity={0.7}
            >
                <View style={checkboxContainerStyle}>
                    {checked && (
                        <Icon name="check-bold" size={11} color="#fff" />
                    )}
                </View>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.labelContainer}
                onPress={() => handleCompare(quote)}
                activeOpacity={0.7}
            >
                <Text style={textStyle}>
                    Add to Compare
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default withComparePlans(HealthComparePlan);

