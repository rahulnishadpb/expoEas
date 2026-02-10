import {StyleSheet} from 'react-native';

const createStyles = Colors =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    modalContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 16,
      padding: 24,
      width: '100%',
      maxWidth: 400,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: Colors.V2_Text,
      textAlign: 'center',
      marginBottom: 12,
    },
    modalDescription: {
      fontSize: 15,
      color: Colors.GRAY_TEXT,
      textAlign: 'center',
      marginBottom: 24,
    },
    confirmButton: {
      backgroundColor: Colors.RED || '#DC3545',
      paddingVertical: 16,
      borderRadius: 10,
      alignItems: 'center',
      marginBottom: 12,
    },
    confirmButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
    },
    cancelButton: {
      backgroundColor: Colors.WHITE,
      paddingVertical: 16,
      borderRadius: 10,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.GREY_LINE_BORDER,
    },
    cancelButtonText: {
      color: Colors.V2_Text,
      fontSize: 16,
      fontWeight: '600',
    },
  });

export default createStyles;

