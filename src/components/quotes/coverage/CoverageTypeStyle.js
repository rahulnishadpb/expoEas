import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
    },
    coverageText: {
        fontSize: 14,
        color: '#333',
        marginRight: 8,
    },
    toolContainer: {
        marginLeft: 4,
    },
    iconButton: {
        padding: 4,
    },
    icon: {
        width: 12,
        height: 12,
    },
    // Badge-style UI for Clinic Only
    badgeTop: {
        position: 'absolute',
        top: 0,
        right: 0,
        zIndex: 10,
        overflow: 'hidden',
    },
    badgeContainer: {
        flexDirection: 'row',
        paddingLeft: 10,
        alignItems: 'center',
        // borderTopLeftRadius: 4,
        // borderBottomLeftRadius: 4,
        overflow: 'hidden',
    },
    badgeBody: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 2,
        justifyContent: 'center',
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#005248',
        textAlign: 'center',
        marginRight: 4,
    },
    badgeTriangle: {
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        position: 'absolute',
        left:0,
        borderLeftWidth: 8,
        borderTopWidth: 12,
        borderBottomWidth: 12,
        borderRightWidth: 0,
        borderLeftColor: '#fff',
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderRightColor: 'transparent',
    },
    badgeIcon: {
        width: 12,
        height: 12,
        tintColor: '#005248',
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
    description: {
        fontSize: 14,
        color: '#333',
        lineHeight: 20,
    },
});

export default styles;

