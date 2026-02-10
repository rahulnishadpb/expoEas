import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    // Fallback Popup Styles
    fallbackPopup: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    fallbackPopupWrapper: {
        backgroundColor: '#fff',
        borderRadius: 8,
        margin: 20,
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
    fallbackBodyWp: {
        padding: 20,
    },
    fallbackDetails: {
        backgroundColor: '#f8f9fa',
        borderRadius: 4,
        borderLeftWidth: 4,
        borderLeftColor: '#007bff',
    },

    // Wellx Popup Styles
    wellxPopup: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    wellxPopupWrapper: {
        backgroundColor: '#fff',
        borderRadius: 8,
        margin: 20,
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
    wellxPopupInnerWrapper: {
        padding: 0,
    },
    wellxHeader: {
        backgroundColor: '#f8f9fa',
        padding: 16,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    textConfirm: {
        fontSize: 16,
        fontWeight: '600',
        color: '#495057',
        textAlign: 'center',
    },
    wellxBody: {
        padding: 20,
    },
});
