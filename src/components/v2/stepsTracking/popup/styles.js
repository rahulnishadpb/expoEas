import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../../utilities/Color';

const {width: screenWidth} = Dimensions.get('window');

const createStyles = () => {
  const Colors = getColors();
  
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: Colors.BACKDROP,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    popupContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 16,
      padding: 24,
      width: screenWidth - 40,
      maxWidth: 400,
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.25,
      shadowRadius: 12,
      elevation: 8,
    },
    header: {
      alignItems: 'center',
      marginBottom: 20,
    },
    iconContainer: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: Colors.POPUP_ICON_BG,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12,
    },
    title: {
      fontSize: 20,
      fontWeight: '700',
      color: Colors.V2_Text,
      textAlign: 'center',
      letterSpacing: 0.3,
    },
    content: {
      marginBottom: 24,
    },
    message: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.V2_Text,
      lineHeight: 24,
      textAlign: 'center',
      marginBottom: 12,
    },
    subMessage: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.GRAY_TEXT,
      lineHeight: 20,
      textAlign: 'center',
    },
    buttonContainer: {
      flexDirection: 'row',
      gap: 12,
    },
    button: {
      flex: 1,
      paddingVertical: 14,
      paddingHorizontal: 20,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cancelButton: {
      backgroundColor: Colors.LIGHT_GRAY,
      borderWidth: 1,
      borderColor: Colors.LIGHT_GRAY,
    },
    transferButton: {
      backgroundColor: Colors.PRIMARY_COLOR,
    },
    cancelButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.GRAY_TEXT,
    },
    transferButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.WHITE,
    },
    warningIconColor: Colors.POPUP_WARNING_ICON,
    infoIconColor: Colors.PRIMARY_COLOR,
    okButton: {
      backgroundColor: Colors.PRIMARY_COLOR,
    },
    okButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.WHITE,
    },
    
    // ProductListPopup styles
    productListOverlay: {
      flex: 1,
      backgroundColor: Colors.BACKDROP,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    productListContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 16,
      padding: 24,
      width: '100%',
      maxWidth: 400,
      maxHeight: '80%',
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.25,
      shadowRadius: 12,
      elevation: 8,
    },
    productListHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    productListHeaderTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: Colors.V2_Text,
      letterSpacing: 0.3,
    },
    productListCloseButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: Colors.LIGHT_GRAY3,
      justifyContent: 'center',
      alignItems: 'center',
    },
    productListCloseIcon: Colors.GRAY_TEXT,
    productListContent: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-around',
      marginTop: 30,
    },
    productCardContainer: {
      width: '27%',
    },

    // PermissionPopup styles
    permissionIconContainer: {
      backgroundColor: Colors.PRIMARY_COLOR + '15',
    },
    permissionIconColor: Colors.PRIMARY_COLOR,
    permissionButton: {
      backgroundColor: Colors.PRIMARY_COLOR,
    },
    permissionButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.WHITE,
    },
    settingsLink: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 16,
      gap: 6,
    },
    settingsLinkColor: Colors.PRIMARY_COLOR,
    settingsLinkText: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.PRIMARY_COLOR,
    },
  });
};

export default createStyles;