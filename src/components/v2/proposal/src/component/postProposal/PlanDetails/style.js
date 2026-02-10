import { StyleSheet } from 'react-native';

import getColors from '../../../../../../../utilities/Color';
import { padding } from '../../../../../../../utilities/Style';

const createStyles = () => {
    const Colors = getColors();

    return StyleSheet.create({
        cardContainer: {
            // borderRadius: 8,
            // backgroundColor: '#fff',
            // margin: 12,
            // elevation: 3,
            // shadowColor: '#000',
            // shadowOpacity: 0.05,
            // shadowRadius: 5,
        },
        cardContent: {
            ...padding('5%', '0%'),
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        logo: {
            width: 80,
            height: 50,
            resizeMode: 'contain',
            borderWidth: 1,
            borderColor: '#f0f0f0',
            borderRadius: 4,
            flexShrink: 0,
            width: 90,
        },
        headerText: {
            width: '70%',
        },
        providerName: {
            fontWeight: '700',
            fontSize: 14,
            color: '#052e5e'
        },
        planName: {
            color: '#333',
            fontSize: 11
        },
        refNo: {
            color: '#777',
            fontSize: 11
        },
        limitsSection: {
            marginTop: 20,
            gap: 10,
        },
        limitRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            // marginVertical: 6,
        },
        limitName: {
            color: '#555',
            fontSize: 12
        },
        limitValue: {
            fontWeight: '600',
            color: '#111',
        },
        footer: {
            paddingHorizontal: 14,
            // paddingBottom: 14,
            borderTopWidth: 1,
            borderTopColor: '#efefef',
            borderBottomWidth: 1,
            borderBottomColor: '#efefef',
            paddingVertical: 10
        },
        amountRow: {
            marginTop: 12,
            alignItems: 'center',
        },
        amountPill: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#eafaf1',
            paddingVertical: 6,
            paddingHorizontal: 12,
            borderRadius: 20,
        },
        amountTextLabel: {
            color: '#27ae60',
            fontWeight: '600',
            fontSize: 14,
        },
        amountText: {
            color: '#111',
            fontWeight: '700',
            fontSize: 14,
            marginLeft: 4,
        },
        // AmountDetail specific styles
        amountDetailContainer: {
            backgroundColor: Colors.BG_LIGHT,
            padding: 12,
            borderRadius: 20,
            marginVertical: 8,
            marginHorizontal: 16,
        },
        amountDetailRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        amountDetailIconWrapper: {
            backgroundColor: Colors.GREEN,
            borderRadius: 999,
            width: 20,
            height: 20,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 8,
        },
        amountDetailLabel: {
            color: Colors.GREEN,
            fontWeight: '600',
            marginRight: 8,
            fontSize: 14,
        },
        amountDetailAmount: {
            color: Colors.TEXT_PRIMARY,
            fontWeight: '700',
            fontSize: 16,
        },
        checkIconColor: Colors.WHITE,
        // PlanDetails specific styles
        policyPremiumContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        policyPremiumValueContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            gap: 5,
            alignItems: 'center',
        },
        paymentFrequencyText: {
            fontSize: 10,
            fontWeight: '500',
            color: Colors.TEXT_SECONDARY,
        },
        checkCircleIconColor: '#54a72b',
    });
}
export default createStyles;
