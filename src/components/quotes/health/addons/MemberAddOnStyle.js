import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    cvrgTypCont: {
        alignSelf: 'flex-start',
        marginTop: 5,
    },
    cvrgHead: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        height: 22,
        paddingHorizontal: 10,
        borderRadius: 4,
        gap: 6,
    },
    cvrgHeadText: {
        fontSize: 10,
        fontWeight: '600',
        color: '#177879',
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    cvrgListCont: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '80%',
        paddingBottom: 20,
    },
    cvrgListHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    cvrgListHeaderText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1F2937',
    },
    closeButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#e0e0e0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    addonListContainer: {
        // paddingHorizontal: 16,
        paddingTop: 8,
    },
    addonItem: {
        marginBottom: 6,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#e8e8e8',
        paddingBottom: 6,
    },
    addonItemActive: {
        backgroundColor: '#f3fbf8',
        borderRadius: 8,
        borderBottomColor: 'transparent',
    },
    typeCoverageField: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#fff',
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    typeCoverageFieldActive: {
        backgroundColor: '#fff',
        borderColor: '#36b37e',
    },
    checkboxContainer: {
        width: 18,
        height: 18,
        borderRadius: 3,
        borderWidth: 1.5,
        borderColor: '#D1D5DB',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    checkboxContainerChecked: {
        backgroundColor: '#36b37e',
        borderColor: '#36b37e',
    },
    typeOfText: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    addonName: {
        fontSize: 12,
        fontWeight: '500',
        color: '#1F2937',
        flex: 1,
    },
    premiumText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1F2937',
    },
    innerList: {
        marginLeft: 28,
        marginTop: 4,
    },
    innerListItem: {
        marginBottom: 4,
    },
    innerTypeCoverageField: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 8,
    },
    innerTypeOfText: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    memberName: {
        fontSize: 12,
        color: '#1F2937',
    },
    memberPremium: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1F2937',
    },
    cvrgInfo: {
        fontSize: 12,
        color: '#9CA3AF',
        fontStyle: 'italic',
        paddingHorizontal: 16,
        marginTop: 8,
    },
    sbmtCvrgBtn: {
        backgroundColor: '#0065ff',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 6,
        marginHorizontal: 16,
        marginTop: 12,
        alignItems: 'center',
    },
    sbmtCvrgBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#fff',
    },
    checkboxDisabled: {
        opacity: 0.5,
    },
});

export default styles;

