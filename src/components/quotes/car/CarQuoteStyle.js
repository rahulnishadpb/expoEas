import { StyleSheet } from 'react-native';
import getColors from '../../../utilities/Color';

const Colors = getColors();

export const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        marginHorizontal: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    featuresContainer: {
        marginVertical: 8,
    },
    integratedBorder: {
        borderWidth: 2,
        borderColor: '#4CAF50',
    },
    ratingShadow: {
        shadowColor: '#f9d107',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 1,
        shadowRadius: 3,
        elevation: 5,
    },
    gridOuter: {
        padding: 12,
        position: 'relative',
    },
    // Rating Container - Absolutely positioned
    ratingContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fdf7d4',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderTopLeftRadius: 4,
        borderTopRightRadius: 0,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 4,
        gap: 4,
        zIndex: 10,
    },
    // Top Section Styles
    topSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 12,
    },
    starIcon: {
        fontSize: 14,
        fontWeight: '700',
        color: '#f7c844',
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#000',
    },
    logoContainer: {
        alignItems: 'center',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#eeee',
        borderRadius: 8,
        flexShrink: 0,
        height: 60,
        justifyContent: 'center',
        width: 60,
    },
    logo: {
        width: '100%',
        height: '100%',
    },
    planNameContainer: {
        flex: 1,
    },
    // Badge Container
    badgeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        marginBottom: 12,
    },
    // Car Value Section
    carValueSection: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        // marginBottom: 12,
        // paddingBottom: 12,
        // borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    carValueLeft: {
        flex: 1,
    },
    carValueRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    carValueLabel: {
        fontSize: 12,
        color: '#7f8c8d',
        marginBottom: 4,
        fontWeight: '500',
    },
    carValueRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    carValueText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#2c3e50',
    },
    editButton: {
        // width: 24,
        // height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    editIcon: {
        width: 16,
        height: 16,
        tintColor: '#007AFF',
    },
    minMaxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 4,
    },
    minMaxText: {
        fontSize: 10,
        color: Colors.GRAY1,
        fontWeight: '500',
    },
    carCompareContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 8,
    },
    // Footer Section
    footer: {
        marginTop: 8,
        // borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
        paddingTop: 0,
    },
    addonsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    addonsAuthorizeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    addonsContainer: {
        flex: 1,
    },
    authorizeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    authorizeButton: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: '#FFFFFF',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 4,
    },
    authorizeButtonText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#2c3e50',
    },
    infoIconButton: {
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoIcon: {
        width: 20,
        height: 20,
    },
    buttonRow: {
        marginTop: 8,
    },
    renewalContainer: {
        marginTop: 0,
        marginHorizontal: -12,
        marginBottom: -12,
        paddingTop: 5,
        paddingBottom: 5,
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
    },
    renewalText: {
        fontSize: 12,
        color: '#000',
        fontWeight: '500',
        textAlign: 'center',
    },
});

