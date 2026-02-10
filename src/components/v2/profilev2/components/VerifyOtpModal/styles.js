import {StyleSheet} from 'react-native';
import getColors from '../../../../../utilities/Color';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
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
      paddingTop: 20,
      maxWidth: 400,
      width: '100%',
    },
    closeButton: { 
      position: 'absolute',
      top: 16,
      right: 16,
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1,
    },
    closeButtonText: {
      fontSize: 24,
      color: Colors.V2_Text,
      fontWeight: '300',
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: Colors.V2_Text,
      textAlign: 'center',
      marginBottom: 12,
      marginTop: 8,
    },
    modalDescription: {
      fontSize: 14,
      color: Colors.AED_SHADE1,
      lineHeight: 20,
      textAlign: 'center',
      marginBottom: 24,
      paddingHorizontal: 12,
    },
    otpInfoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 24,
      paddingHorizontal: 8,
    },
    otpInfoText: {
      fontSize: 14,
      color: Colors.V2_Text,
      textAlign: 'center',
      lineHeight: 20,
    },
    mobileNumberText: {
      fontSize: 14,
      color: Colors.V2_Text,
      fontWeight: '600',
    },
    editButton: {
      marginLeft: 8,
      padding: 4,
    },
    editIcon: {
      fontSize: 14,
    },
    // OTP Box styles
    otpBoxWrapper: {
      alignItems: 'center',
      marginBottom: 20,
    },
    otpContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    otpBox: {
      width: 56,
      height: 56,
      borderRadius: 10,
      borderWidth: 1.5,
      borderColor: Colors.GREY_LINE_BORDER,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.WHITE,
    },
    otpDash: {
      fontSize: 18,
      color: Colors.CALENDAR_DAY_DISABLED,
      marginHorizontal: 6,
      fontWeight: '300',
    },
    otpBoxFocused: {
      borderColor: Colors.BLUE1,
      borderWidth: 2,
    },
    otpBoxFilled: {
      borderColor: Colors.GREY_LINE_BORDER,
      backgroundColor: Colors.DISABLE_GRAY,
    },
    otpBoxError: {
      borderColor: Colors.RED1,
    },
    otpBoxSuccess: {
      borderColor: Colors.GREEN1,
    },
    otpText: {
      fontSize: 24,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    otpTextError: {
      color: Colors.RED1,
    },
    otpTextSuccess: {
      color: Colors.GREEN1,
    },
    hiddenInput: {
      position: 'absolute',
      opacity: 0,
      height: 0,
      width: 0,
    },
    errorText: {
      fontSize: 12,
      color: Colors.RED1,
      textAlign: 'center',
      marginTop: 10,
    },
    // Loading
    loadingContainer: {
      alignItems: 'center',
      marginBottom: 16,
    },
    // Resend OTP section
    resendContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
    },
    didntReceiveText: {
      fontSize: 13,
      color: Colors.AED_SHADE1,
    },
    resendButtonText: {
      fontSize: 13,
      color: Colors.BLUE1,
      fontWeight: '600',
      marginLeft: 8,
    },
    resendButtonTextDisabled: {
      fontSize: 13,
      color: Colors.AED_SHADE1,
      marginLeft: 8,
    },
    timerText: {
      fontSize: 13,
      color: Colors.AED_SHADE1,
    },
    // Confirm Button
    confirmButton: {
      backgroundColor: Colors.BLUE1,
      borderRadius: 28,
      paddingVertical: 14,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 4,
    },
    confirmButtonDisabled: {
      backgroundColor: Colors.BLUE1,
      opacity: 0.6,
    },
    confirmButtonText: {
      fontSize: 15,
      fontWeight: '600',
      color: Colors.WHITE,
    },
  });
};
export default createStyles;
