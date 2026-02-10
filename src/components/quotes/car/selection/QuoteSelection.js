import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import withPlanDetails from '../../hoc/WithPlanDetails.js';
import { PLAN_DETAILS } from '../../../../utilities/Constants.js';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage.js';

const QuoteSelection = (props) => {
    const { handleDetailsButtonClick, quote } = props;
    const { providerLogo, planName } = quote;
    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <CustomImage 
                    source={{ uri: providerLogo }} 
                    style={styles.logo} 
                    resizeMode="contain"
                />
            </View>
            <TouchableOpacity 
                onPress={() => handleDetailsButtonClick(quote, PLAN_DETAILS)}
                activeOpacity={0.7}
            >
                <Text style={styles.planName}>{planName}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 8,
    },
    logoContainer: {
        width: 60,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: '100%',
        height: '100%',
    },
    planName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#007AFF',
        textDecorationLine: 'underline',
    },
});

export default withPlanDetails(QuoteSelection);
