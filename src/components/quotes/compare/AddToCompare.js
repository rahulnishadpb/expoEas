import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import styles from './AddToCompareStyle';

function AddToCompare({ id, checked, handleClick, quote, labelName, addClass }) {
    const isPlanActionBarStyle = addClass === 'term--add-compare-block';
    const isTravelStyle = addClass === 'travel--add-compare-block';
    const checkboxStyle = isTravelStyle
      ? styles['travel--add-compare-blockCheckbox']
      : (isPlanActionBarStyle ? styles['term--add-compare-blockCheckbox'] : styles.boxCheckbox);
    const checkboxOuterStyle = isTravelStyle
      ? styles['travel--add-compare-blockCheckboxOuter']
      : (isPlanActionBarStyle ? styles['term--add-compare-blockCheckboxOuter'] : styles.boxCheckboxOuter);
    const checkedStyle = isTravelStyle
      ? styles['travel--add-compare-blockChecked']
      : (isPlanActionBarStyle ? styles['term--add-compare-blockChecked'] : styles.checkboxChecked);
    const textStyle = isTravelStyle
      ? styles['travel--add-compare-blockText']
      : (isPlanActionBarStyle ? styles['term--add-compare-blockText'] : styles.labelText);
    const checkboxContainerStyle = isTravelStyle
      ? [checkboxStyle, checked && { borderColor: '#2a63f6', backgroundColor: '#2a63f6' }]
      : (isPlanActionBarStyle ? [checkboxStyle, checked && { borderColor: '#0065ff', backgroundColor: '#0065ff' }] : checkboxStyle);

    const containerStyle = isTravelStyle
      ? [styles['travel--add-compare-block'], styles['travel--add-compare-blockContainer']]
      : [addClass && styles[addClass], styles.compareAddSection];

    // Product-specific icon size: car = 18, term/travel = 12
    const isCarStyle = !isPlanActionBarStyle && !isTravelStyle;
    const iconSize = isCarStyle ? 18 : 12;

    return (
        <View style={containerStyle}>
            <TouchableOpacity
                style={checkboxOuterStyle}
                onPress={() => handleClick(quote)}
                activeOpacity={0.7}
            >
                <View style={checkboxContainerStyle}>
                    {checked && (
                        <Icon name="check" size={iconSize} color="#fff" style={{ fontWeight: '900' }} />
                    )}
                </View>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.labelContainer}
                onPress={() => handleClick(quote)}
                activeOpacity={0.7}
            >
                <Text style={textStyle}>
                    {labelName}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

export default AddToCompare;
