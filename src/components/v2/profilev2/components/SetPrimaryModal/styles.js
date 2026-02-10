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
    closeButton: {
      position: 'absolute',
      top: 16,
      right: 16,
      width: 30,
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
    },
    closeButtonText: {
      fontSize: 28,
      color: Colors.TEXT_DISABLE_DARK,
      fontWeight: '300',
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: Colors.V2_Text,
      textAlign: 'center',
      marginBottom: 20,
      marginTop: 10,
    },
    modalDescription: {
      fontSize: 15,
      color: Colors.V2_Text,
      lineHeight: 22,
      marginBottom: 16,
    },
    bulletContainer: {
      marginBottom: 20,
    },
    bulletPoint: {
      fontSize: 14,
      color: Colors.V2_Text,
      lineHeight: 22,
      marginBottom: 12,
    },
    modalSeparator: {
      height: 1,
      backgroundColor: Colors.GREY_LINE_BORDER,
      marginBottom: 20,
      borderStyle: 'dashed',
    },
    confirmationRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 20,
    },
    checkboxContainer: {
      marginRight: 12,
      marginTop: 2,
    },
    checkbox: {
      width: 22,
      height: 22,
      borderWidth: 2,
      borderColor: Colors.GREY_LINE_BORDER,
      borderRadius: 4,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxChecked: {
      backgroundColor: Colors.BLUE1,
      borderColor: Colors.BLUE1,
    },
    checkmark: {
      color: Colors.WHITE,
      fontSize: 14,
      fontWeight: 'bold',
    },
    confirmationText: {
      flex: 1,
      fontSize: 14,
      color: Colors.V2_Text,
      lineHeight: 20,
    },
    confirmButton: {
      backgroundColor: Colors.BLUE1,
      paddingVertical: 16,
      borderRadius: 10,
      alignItems: 'center',
    },
    confirmButtonDisabled: {
      backgroundColor: Colors.BLUE2,
    },
    confirmButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
    },
  });

export default createStyles;
