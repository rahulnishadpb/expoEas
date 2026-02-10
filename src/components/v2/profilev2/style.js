import {StyleSheet, Platform} from 'react-native';
import getColors from '../../../utilities/Color';
import {margin, padding} from '../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    mainContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    scrollContainer: {
      flex: 1,
    },
    scrollContentContainer: {
      flexGrow: 1,
      paddingBottom: 20,
    },
    formContainer: {
      flex: 1,
      paddingBottom: 20,
    },

    // Header Styles
    headerContainer: {
      backgroundColor: Colors.BLUE1,
      paddingTop: Platform.OS === 'ios' ? 0 : 20,
      paddingBottom: 30,
      paddingHorizontal: 20,
    },
    headerContent: {
      alignItems: 'flex-start',
    },
    headerTitle: {
      fontSize: 26,
      fontWeight: 'bold',
      color: Colors.WHITE,
      marginBottom: 6,
    },
    headerSubtitle: {
      fontSize: 14,
      color: Colors.HEADER_SUBTITLE,
      fontWeight: '400',
    },

    // Tab Styles
    tabContainer: {
      backgroundColor: Colors.WHITE,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: Colors.LIGHT_BLUE_BORDER,
    },
    tabScrollContent: {
      paddingHorizontal: 16,
      alignItems: 'center',
    },
    tabButton: {
      paddingHorizontal: 16,
      paddingVertical: 10,
      marginRight: 8,
      borderBottomWidth: 2,
      borderBottomColor: Colors.TRANSPARENT,
    },
    activeTabButton: {
      borderBottomColor: Colors.BLUE1,
    },
    tabButtonText: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.TAB_INACTIVE_TEXT,
    },
    activeTabButtonText: {
      color: Colors.BLUE1,
      fontWeight: '600',
    },

    // Form Field Styles
    fieldContainer: {
      ...margin('1.5%', '4.5%', '1.5%', '4.5%'),
    },
    labelContainer: {
      marginBottom: 6,
    },
    labelText: {
      color: Colors.V2_Text,
      fontSize: 14,
      fontWeight: '400',
    },
    inputContainer: {
      backgroundColor: Colors.WHITE,
      borderWidth: 2,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      borderRadius: 10,
      ...padding('4%'),
    },
    inputStyle: {
      fontSize: 14,
      color: Colors.V2_Text,
      padding: 0,
      minHeight: Platform.OS === 'android' ? 20 : undefined,
    },

    // Gender Selection Styles
    genderContainer: {
      flexDirection: 'row',
    },
    optionCard: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      borderRadius: 10,
      paddingVertical: 12,
      paddingHorizontal: 20,
      backgroundColor: Colors.WHITE,
      marginRight: 12,
    },
    selectedCard: {
      borderColor: Colors.BLUE1,
      backgroundColor: Colors.SELECTED_CARD_BG,
    },
    optionText: {
      fontSize: 14,
      color: Colors.V2_Text,
    },
    selectedText: {
      fontWeight: '600',
      color: Colors.BLUE1,
    },

    // Button Styles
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
    saveButtonContainer: {
      ...padding('4%'),
      backgroundColor: Colors.WHITE,
      borderTopWidth: 1,
      borderTopColor: Colors.LIGHT_BLUE_BORDER,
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
      backgroundColor: Colors.DISABLED_BUTTON_BG,
    },

    // Error Styles
    errorText: {
      color: Colors.RED,
      fontSize: 13,
      fontWeight: '400',
    },
    fieldErrorText: {
      color: Colors.RED,
      fontSize: 12,
      marginTop: 4,
      marginLeft: 20,
    },

    // Loader Styles
    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },

    // Success Styles
    successContainer: {
      ...padding('3%'),
      marginHorizontal: 16,
      marginBottom: 8,
      backgroundColor: Colors.SUCCESS_BG,
      borderRadius: 8,
    },
    successText: {
      color: Colors.SUCCESS_TEXT,
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
    },

    // Error Styles
    errorContainer: {
      ...padding('3%'),
      marginHorizontal: 16,
      marginBottom: 8,
      backgroundColor: Colors.LIGHTEST_PINK || '#FEE2E2',
      borderRadius: 8,
    },
  });
};

export default createStyles;
