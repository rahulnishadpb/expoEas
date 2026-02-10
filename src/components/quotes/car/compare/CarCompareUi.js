import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import withComparePlans from '../../hoc/withComparePlans';
import { styles } from './CarCompareUiStyle';

const CarCompareUi = ({ handleCompare, quote, checked }) => {
    return (
        <TouchableOpacity
            style={[styles.compareContainer, checked && styles.selectedCompare]}
            onPress={() => handleCompare(quote)}
            activeOpacity={0.7}
        >
            <View style={[styles.compareCircle, checked && styles.compareCircleSelected]}>
                {checked && <Icon name="check-bold" size={12} color="#fff" />}
            </View>
            <Text style={[styles.compareText, checked && styles.compareTextSelected]}>
                Compare
            </Text>
        </TouchableOpacity>
    );
};

export default withComparePlans(CarCompareUi);
