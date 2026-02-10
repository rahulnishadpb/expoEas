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
      zIndex: 1,
    },
    closeButtonText: {
      fontSize: 28,
      color: Colors.V2_Text,
      fontWeight: '300',
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: Colors.V2_Text,
      textAlign: 'center',
      marginBottom: 12,
      marginTop: 10,
    },
    modalDescription: {
      fontSize: 14,
      color: Colors.PLACEHOLDER_DARK,
      lineHeight: 20,
      textAlign: 'center',
      marginBottom: 24,
      paddingHorizontal: 10,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.5,
      borderColor: Colors.BLUE1,
      borderRadius: 10,
      backgroundColor: Colors.WHITE,
      marginBottom: 20,
      height: 56,
    },
    countryCodeSection: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
    },
    flagIcon: {
      width: 24,
      height: 16,
      marginRight: 6,
    },
    countryCode: {
      fontSize: 16,
      color: Colors.V2_Text,
      fontWeight: '500',
    },
    chevronIcon: {
      width: 12,
      height: 12,
      marginLeft: 4,
      tintColor: Colors.BLUE1,
    },
    divider: {
      width: 1,
      height: 24,
      backgroundColor: Colors.GREY_LINE_BORDER,
    },
    input: {
      flex: 1,
      paddingHorizontal: 16,
      fontSize: 16,
      color: Colors.V2_Text,
    },
    inputFullWidth: {
      flex: 1,
    },
    spinnerContainer: {
      paddingRight: 16,
    },
    sendOtpButton: {
      backgroundColor: Colors.BLUE1,
      paddingVertical: 16,
      borderRadius: 10,
      alignItems: 'center',
    },
    sendOtpButtonDisabled: {
      backgroundColor: Colors.BLUE2,
    },
    sendOtpButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
    },
  });

export default createStyles;
