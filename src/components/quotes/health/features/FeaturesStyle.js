import { StyleSheet } from 'react-native';
import getColors from '../../../../utilities/Color';

const Colors = getColors();

const styles = StyleSheet.create({
    container: {
        marginVertical: 8,
    },
    networkListContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    networkListLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    networkListText: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.BLUE_D1,
    },
    infoIconButton: {
        padding: 2,
    },
    infoIconCircle: {
        width: 15,
        height: 15,
        borderRadius: 9,
        borderWidth: 1,
        borderColor: '#000000',
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoIconText: {
        fontSize: 9,
        fontWeight: '600',
        color: '#000000',
    },
    iconButton: {
        padding: 4,
    },
    icon: {
        width: 16,
        height: 16,
    },
    tooltipContainer: {
        marginLeft: 4,
    },
    breadcrumbContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    breadcrumbText: {
        fontSize: 13,
        color: '#007AFF',
        fontWeight: '500',
    },
    breadcrumbClickable: {
        textDecorationLine: 'underline',
    },
    networkButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#007AFF',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 6,
        gap: 8,
    },
    networkButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    dropArrow: {
        width: 0,
        height: 0,
        borderLeftWidth: 4,
        borderRightWidth: 4,
        borderTopWidth: 6,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: '#fff',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    tooltipContent: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        maxWidth: '90%',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    tooltipText: {
        fontSize: 13,
        color: '#333',
        lineHeight: 18,
    },
    rightSection: {
        marginLeft: 12,
    },
    mobileButton: {
        backgroundColor: '#0066cc',
    },
    webButton: {
        backgroundColor: '#007AFF',
    },
});

export default styles;

