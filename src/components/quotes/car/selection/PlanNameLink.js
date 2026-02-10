import React from 'react';
import { Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import withPlanDetails from '../../hoc/WithPlanDetails.js';
import { PLAN_DETAILS } from '../../../../utilities/Constants.js';
import Icons from '../../../../utilities/IconsV2.js';

const PlanNameLink = (props) => {
    const { handleDetailsButtonClick, quote, style } = props;
    const { planName } = quote || {};

    return (
        <TouchableOpacity
            style={[styles.container, style]}
            onPress={() => handleDetailsButtonClick(quote, PLAN_DETAILS)}
            activeOpacity={0.7}
        >
            <Text
                style={styles.planName}
                numberOfLines={2}
                ellipsizeMode="tail"
            >
                {planName}
            </Text>
            <Image
                source={{ uri: Icons.IC_RIGHT_CHEVRON }}
                style={styles.arrowIcon}
                resizeMode="contain"
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
    },
    planName: {
        flex: 1,
        fontSize: 14,
        fontWeight: '500',
        paddingRight: 1,
        color: '#2c3e50',
    },
    arrowIcon: {
        width: 15,
        height: 15,
        tintColor: '#007AFF',
    },
});

export default withPlanDetails(PlanNameLink);

