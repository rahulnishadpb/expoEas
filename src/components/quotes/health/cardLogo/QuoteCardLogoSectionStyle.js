import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    cardAMainProductLeft: {
        marginBottom: 12,
    },
    sliderDamanTag: {
        backgroundColor: '#1E3A8A',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        marginBottom: 8,
    },
    exDamText: {
        flexDirection: 'row',
        alignItems: 'center',
        fontSize: 12,
        color: '#fff',
        fontWeight: '600',
    },
    pbWhiteIcon: {
        width: 90,
        height: 45,
        marginLeft: 6,
    },
    planHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },
    productLogoBlock: {
        width: 90,
        height: 45,
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#f0f0f0',
        padding: 4,
        borderRadius: 4,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    providerLogo: {
        width: '100%',
        height: '100%',
    },
    productCar: {
        flex: 1,
    },
    planHeaderRight: {
        flex: 1,
    },
    planHeaderTitleContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 8,
    },
    planHeaderTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1F2937',
        lineHeight: 22,
    },
});

export default styles;

