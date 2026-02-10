import { StyleSheet } from 'react-native';
import getColors from '../../../utilities/Color';

const Colors = getColors();

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: Colors.WHITE || '#FFFFFF',
        borderRadius: 12,
        marginHorizontal: 16,
        marginVertical: 8,
        borderWidth: 1,
        borderColor: Colors.BORDER1 || '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        overflow: 'hidden',
    },
    offerBanner: {
        backgroundColor: '#DFFBF0',
        paddingVertical: 6,
        paddingHorizontal: 12,
    },
    offerText: {
        color: '#157879',
        fontSize: 11,
        fontWeight: '500',
    },
    cardContent: {
        padding: 14,
    },
    headerSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    logoContainer: {
        width: 90,
        height: 45,
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        padding: 4,
    },
    providerLogo: {
        width: '100%',
        height: '100%',
    },
    planInfoContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    providerNameText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.V2_Text || '#1F2937',
        flexWrap: 'wrap',
    },
    planDetailsSection: {
        marginBottom: 12,
    },
    limitRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingVertical: 6,
    },
    limitLabel: {
        fontSize: 13,
        color: Colors.TEXT_VALUE || '#6B7280',
        fontWeight: '400',
        flex: 1,
        flexWrap: 'wrap',
    },
    limitValue: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.V2_Text || '#1F2937',
        textAlign: 'right',
        flex: 1,
        flexWrap: 'wrap',
    },
    featuresSection: {
        marginBottom: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: Colors.BORDER1 || '#E5E7EB',
    },
    featuresHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    featuresTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.BLUE_D1 || '#3B82F6',
    },
    planDetailsButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'transparent',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#3B82F6',
    },
    planDetailsText: {
        fontSize: 12,
        color: '#3B82F6',
        fontWeight: '500',
        marginRight: 4,
    },
    planDetailsIcon: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: '#3B82F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    featuresList: {
        flexDirection: 'column',
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    checkIconContainer: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: '#22C55E',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
        marginTop: 1,
    },
    featureText: {
        fontSize: 13,
        color: Colors.V2_Text || '#1F2937',
        fontWeight: '400',
        flex: 1,
        flexWrap: 'wrap',
    },
    actionSection: {
        marginTop: 8,
    },
    getQuoteButton: {
        backgroundColor: '#3B82F6',
        borderRadius: 8,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    getQuoteButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    compareSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
});

export default styles;
