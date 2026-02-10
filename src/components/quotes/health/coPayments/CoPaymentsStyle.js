import { StyleSheet } from 'react-native';
import getColors from '../../../../utilities/Color';

const Colors = getColors();

const styles = StyleSheet.create({
    cardCopay: {
        // backgroundColor: 'red',
        // borderRadius: 8,
        // padding: 16,
        // marginBottom: 12,
        // shadowColor: '#000',
        // shadowOffset: { width: 0, height: 2 },
        // shadowOpacity: 0.1,
        // shadowRadius: 4,
        // elevation: 3,
        padding: 12,
        borderTopWidth: 1,
        borderColor: '#efefef',
        marginTop: 8,
    },
    cardCopayHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
        flexWrap: 'wrap',
    },
    textCopay: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.BLACK,
        marginRight: 8,
    },
    changeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
        paddingHorizontal: 8,
        marginRight: 8,
    },
    changeButtonText: {
        fontSize: 12,
        color: '#1976d2',
        fontWeight: '500',
        marginRight: 4,
    },
    dropArrow: {
        width: 0,
        height: 0,
        borderLeftWidth: 4,
        borderRightWidth: 4,
        borderTopWidth: 6,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: '#1976d2',
    },
    tooltipContainer: {
        marginRight: 8,
    },
    infoIconCircle: {
        width: 13,
        height: 13,
        borderRadius: 9,
        borderWidth: 1,
        borderColor: '#666666',
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoIconText: {
        fontSize: 10,
        fontWeight: '600',
        color: '#666666',
    },
    planDetailsContainer: {
        marginLeft: 'auto',
    },
    btnPlanDetails: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cardCopayBody: {
        // marginTop: 8,
        // backgroundColor: 'red',

    },
    cardCopayItem: {
        flexDirection: 'row',
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'space-between',
        // paddingVertical: 8,
        paddingHorizontal: 12,
        // minWidth: 120,
    },
    copayIconContainer: {
        marginRight: 8,
    },
    copayIcon: {
        width: 18,
        height: 18,
    },
    copayValueText: {
        fontSize: 12,
        fontWeight: '400',
        color: '#000000',
    },
    copayToolTip: {
        fontSize: 12,
        color: '#9CA3AF',
        marginTop: 4,
        lineHeight: 16,
    },
    noCoPaymentsContainer: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
    },
    noCoPaymentsTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 8,
    },
    noCoPaymentsContent: {
        fontSize: 14,
        color: '#6B7280',
    },
    listContainer: {
        paddingBottom: 8,
        paddingRight: 8,
    },
});

export default styles;

