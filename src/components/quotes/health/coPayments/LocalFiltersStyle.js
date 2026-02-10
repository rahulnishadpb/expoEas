import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    // Mobile Styles
    coPaymentContainerBottom: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        maxHeight: '80%',
    },
    coPaymentContainerInner: {
        padding: 16,
    },
    coPaymentContainerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: 12,
        marginBottom: 12,
    },
    coPaymentTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1a3a5c',
    },
    btnCoPaymentClose: {
        padding: 4,
    },
    closeIcon: {
        width: 20,
        height: 20,
        tintColor: '#1a3a5c',
    },
    coPaymentContainerBody: {
        marginTop: 4,
    },
    coPaymentListSection: {
        paddingBottom: 16,
    },
    coPaymentListItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    activeItem: {
        backgroundColor: '#e6f7f7',
        borderColor: '#b8e8e8',
    },
    coPaymentListItemLeft: {
        flex: 1,
        paddingRight: 10,
    },
    coPaymentListItemText: {
        fontSize: 11,
        color: '#1a3a5c',
        lineHeight: 16,
        fontWeight: '500',
    },
    coPaymentListItemRight: {
        alignItems: 'flex-end',
    },
    priceButton: {
        backgroundColor: '#E85A2C',
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 6,
    },
    priceButtonText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#fff',
    },

    // Desktop Styles
    localFiltersModal: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    coPaymentBody: {
        backgroundColor: '#fff',
        borderRadius: 12,
        width: '90%',
        maxWidth: 900,
        maxHeight: '90%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    coPaymentMain: {
        flex: 1,
    },
    headerViewPlan: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    titleViewPlan: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1a3a5c',
    },
    planClose: {
        width: 20,
        height: 20,
        backgroundColor: '#E5E7EB',
        borderRadius: 10,
    },
    coPaymentPlanViewBodyMain: {
        flex: 1,
        padding: 16,
    },
    viewPlanTable: {
        flex: 1,
    },
    cardTable: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        overflow: 'hidden',
    },
    cardTableHeader: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    cardTrItem: {
        flex: 1,
        paddingHorizontal: 6,
    },
    cardTrText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#374151',
    },
    cardTableBody: {
        flexDirection: 'row',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
        backgroundColor: '#fff',
    },
    selectedRow: {
        backgroundColor: '#e6f7f7',
    },
    cardTdItem: {
        flex: 1,
        paddingHorizontal: 6,
        justifyContent: 'center',
    },
    cardTdText: {
        fontSize: 11,
        color: '#374151',
    },
    closePopupOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'transparent',
        zIndex: -1,
    },
});

export default styles;
