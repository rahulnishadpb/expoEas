import {StyleSheet} from 'react-native';

const createStyles = Colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 6,
    },
    section: {
      marginBottom: 2,
      marginTop: 24,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginBottom: 12,
    },
    mobileRowContainer: {
      marginBottom: 8,
    },
    emailRowContainer: {
      marginBottom: 8,
    },
    rowWithDeleteIcon: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    inputCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: Colors.WHITE,
      borderRadius: 10,
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderWidth: 1,
      borderColor: Colors.LIGHT_BLUE_BORDER || Colors.GREY_LINE_BORDER,
    },
    inputCardFlex: {
      flex: 1,
    },
    inputCardDisabled: {
      backgroundColor: Colors.BG_SHADE || '#F5F5F5',
      opacity: 0.8,
    },
    mobileNumberContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    countryCodeDisabled: {
      fontSize: 16,
      color: Colors.DISABLED_BUTTON_BG || '#9CA3AF',
      fontWeight: '400',
    },
    numberDivider: {
      width: 1,
      height: 20,
      backgroundColor: Colors.GREY_LINE_BORDER || '#E0E0E0',
      marginHorizontal: 12,
    },
    mobileNumberText: {
      fontSize: 16,
      color: Colors.V2_Text,
      fontWeight: '400',
    },
    rowActions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    countryCodeSection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    flagIcon: {
      width: 24,
      height: 16,
      marginRight: 8,
    },
    countryCodeText: {
      fontSize: 16,
      color: Colors.V2_Text,
      fontWeight: '400',
    },
    divider: {
      width: 1,
      height: 24,
      backgroundColor: Colors.LIGHT_BLUE_BORDER,
      marginHorizontal: 14,
    },
    input: {
      flex: 1,
      fontSize: 18,
      color: Colors.V2_Text,
      fontWeight: '500',
      padding: 0,
    },
    emailCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: Colors.WHITE,
      borderRadius: 10,
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderWidth: 1,
      borderColor: Colors.LIGHT_BLUE_BORDER || Colors.GREY_LINE_BORDER,
    },
    emailCardDisabled: {
      backgroundColor: Colors.BG_SHADE || '#F5F5F5',
      opacity: 0.8,
    },
    maskedInputText: {
      flex: 1,
      fontSize: 16,
      color: Colors.V2_Text,
      fontWeight: '400',
    },
    primaryButton: {
      backgroundColor: Colors.BG_SHADE || '#F5F5F5',
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      marginLeft: 12,
      alignItems: 'center',
    },
    primaryButtonText: {
      fontSize: 13,
      color: Colors.DISABLED_BUTTON_BG || Colors.GRAY1 || '#666666',
      fontWeight: '500',
    },
    setPrimaryButton: {
      paddingHorizontal: 12,
      paddingVertical: 8,
      marginLeft: 12,
    },
    setPrimaryButtonText: {
      fontSize: 13,
      color: Colors.BLUE1,
      fontWeight: '500',
    },
    deleteButtonOutside: {
      marginLeft: 10,
    },
    deleteIconContainer: {
      width: 44,
      height: 44,
      borderRadius: 8,
      backgroundColor:Colors.LIGHTEST_PINK,
      alignItems: 'center',
      justifyContent: 'center',
    },
    separator: {
      height: 1,
      backgroundColor:Colors.GREY_LINE_BORDER,
      marginVertical: 8,
    },
    addButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    addIcon: {
      fontSize: 18,
      color: Colors.BLUE1,
      fontWeight: '600',
      marginRight: 6,
    },
    addText: {
      fontSize: 14,
      color: Colors.BLUE1,
      fontWeight: '500',
    },
    // Chevron icon for country picker
    chevronIcon: {
      width: 12,
      height: 12,
      marginLeft: 4,
      tintColor: Colors.BLUE1,
    },
    // Sticky Footer Styles
    stickyFooterContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: Colors.WHITE,
      zIndex: 10,
      borderTopWidth: 1,
      borderTopColor: Colors.LIGHT_BLUE_BORDER,
    },
    fixedButtonContainer: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: Colors.WHITE,
    },
    saveButton: {
      backgroundColor: Colors.BLUE1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 16,
      borderRadius: 10,
    },
    saveButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
    },
    disabledButton: {
      backgroundColor: Colors.DISABLED_BUTTON_BG || '#9CA3AF',
    },
    // Message Banner Styles
    successContainer: {
      padding: 12,
      marginHorizontal: 16,
      marginBottom: 8,
      backgroundColor: Colors.SUCCESS_BG || '#D1FAE5',
      borderRadius: 8,
    },
    successText: {
      color: Colors.SUCCESS_TEXT || '#065F46',
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
    },
    errorContainer: {
      padding: 12,
      marginHorizontal: 16,
      marginBottom: 8,
      backgroundColor: Colors.LIGHTEST_PINK || '#FEE2E2',
      borderRadius: 8,
    },
    errorText: {
      color: Colors.RED || '#DC2626',
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
    },
  });

export default createStyles;
