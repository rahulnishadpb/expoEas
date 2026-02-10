import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(37, 56, 88, 0.7)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    container: {
      backgroundColor: Colors.WHITE,
      borderRadius: 9,
      width: '100%',
      maxWidth: 552,
      overflow: 'hidden',
    },
    header: {
      backgroundColor: Colors.BG_LIGHT,
      borderBottomWidth: 1,
      borderBottomColor: Colors.BORDER_LIGHT,
      borderTopLeftRadius: 9,
      borderTopRightRadius: 9,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      paddingVertical: 18,
    },
    alertTitle: {
      fontSize: 18,
      fontWeight: '500',
      color: Colors.BLUE_TEXT1,
    },
    warningIconColor: Colors.ORANGE,
    content: {
      paddingHorizontal: 20,
      paddingVertical: 35,
    },
    messageText: {
      fontSize: 18,
      textAlign: 'center',
      color: Colors.TEXT_PRIMARY,
      marginBottom: 30,
      lineHeight: 24,
    },
    buttonGroup: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 20,
      marginBottom: 25,
    },
    button: {
      paddingVertical: 16,
      paddingHorizontal: 15,
      borderRadius: 4,
      minWidth: 160,
      alignItems: 'center',
    },
    fillButton: {
      backgroundColor: Colors.ORANGE,
    },
    fillText: {
      color: Colors.WHITE,
      fontSize: 15,
      fontWeight: '500',
    },
    outlineButton: {
      borderWidth: 1,
      borderColor: Colors.ORANGE,
      backgroundColor: 'transparent',
    },
    outlineText: {
      color: Colors.ORANGE,
      fontSize: 15,
      fontWeight: '500',
    },
    reenterText: {
      fontSize: 15,
      color: Colors.ORANGE,
      textAlign: 'center',
      textDecorationLine: 'underline',
    },
    // PopupFallBack specific styles
    popupOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.7)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    innerContainer: {
      width: '90%',
      borderRadius: 10,
      overflow: 'hidden',
    },
    closeBtn: {
      position: 'absolute',
      top: 10,
      right: 10,
      zIndex: 10,
      padding: 10,
    },
    closeIconColor: Colors.WHITE,
    background: {
      width: '100%',
      padding: 20,
      justifyContent: 'center',
    },
    backgroundImage: {
      resizeMode: 'cover',
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
    },
    popupContent: {
      backgroundColor: 'rgba(255,255,255,0.9)',
      borderRadius: 10,
      padding: 16,
    },
    message: {
      fontSize: 14,
      marginBottom: 16,
      color: Colors.BLACK,
    },
    header: {
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 10,
      color: Colors.BLACK,
    },
    proceedBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: Colors.BLUE1,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 5,
    },
    proceedText: {
      color: Colors.WHITE,
      fontWeight: '600',
      marginRight: 6,
    },
    arrowIconColor: Colors.WHITE,
    // PremiumChangePopup specific styles
    premiumOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    premiumDialog: {
      backgroundColor: Colors.WHITE,
      padding: 24,
      borderRadius: 12,
      width: '85%',
      elevation: 4,
    },
    premiumHeader: {
      alignItems: 'center',
      marginBottom: 16,
    },
    premiumHeaderText: {
      marginTop: 8,
      fontSize: 20,
      fontWeight: 'bold',
      color: Colors.ORANGE,
    },
    premiumMessage: {
      fontSize: 16,
      textAlign: 'center',
      marginVertical: 16,
      color: Colors.TEXT_PRIMARY,
    },
    premiumButtonContainer: {
      flexDirection: 'column',
      gap: 12,
    },
    premiumButton: {
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: 'center',
    },
    premiumBorderButton: {
      borderWidth: 1,
      borderColor: Colors.ORANGE,
    },
    premiumBorderButtonText: {
      color: Colors.ORANGE,
      fontSize: 16,
      fontWeight: '600',
    },
    premiumPrimaryButton: {
      backgroundColor: Colors.ORANGE,
    },
    premiumPrimaryButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
    },
    premiumErrorIconColor: Colors.ORANGE,
    // RedirectFallBack specific styles
    redirectOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    redirectContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 10,
      width: '90%',
      maxWidth: 517,
      padding: 25,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    redirectContent: {
      width: '100%',
      paddingRight: 40,
    },
    redirectMessage: {
      fontSize: 15,
      color: Colors.BLUE1,
      marginBottom: 20,
    },
    redirectButton: {
      backgroundColor: Colors.BLUE1,
      borderRadius: 8,
      height: 45,
      maxWidth: 185,
      width: '100%',
      paddingHorizontal: 10,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 5,
    },
    redirectButtonText: {
      color: Colors.WHITE,
      fontSize: 15,
      marginRight: 6,
    },
    redirectButtonRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      marginTop: -50,
    },
    redirectIconColor: Colors.WHITE,
  });
};

export default createStyles;
