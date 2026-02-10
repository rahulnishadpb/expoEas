import {StyleSheet} from 'react-native';

const createStyles = Colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginBottom: 4,
    },
    sectionSubtitle: {
      fontSize: 13,
      color: Colors.GRAY_TEXT,
      marginBottom: 16,
    },
    card: {
      backgroundColor: Colors.WHITE,
      borderWidth: 1.5,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      borderRadius: 12,
      paddingVertical: 2,
    },
    settingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 10,
      paddingHorizontal: 14,
    },
    settingRowBorder: {
      // No border between rows
    },
    leftContent: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconContainer: {
      width: 28,
      height: 28,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    settingLabel: {
      fontSize: 15,
      fontWeight: '500',
      color: Colors.V2_Text,
    },
    // Toggle switch styles
    toggleContainer: {
      width: 48,
      height: 26,
      borderRadius: 13,
      padding: 2,
      justifyContent: 'center',
    },
    toggleActive: {
      backgroundColor: Colors.BLUE1,
    },
    toggleInactive: {
      backgroundColor: Colors.GRAY88 || '#9CA3AF',
    },
    toggleCircle: {
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: Colors.WHITE,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.2,
      shadowRadius: 1.5,
      elevation: 2,
    },
    toggleCircleActive: {
      alignSelf: 'flex-end',
    },
    toggleCircleInactive: {
      alignSelf: 'flex-start',
    },
    // Locked toggle styles
    lockedToggleContainer: {
      width: 48,
      height: 26,
      borderRadius: 13,
      backgroundColor: Colors.LIGHT_BLUE_BORDER || '#E0E7FF',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    lockedToggleCircle: {
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: Colors.WHITE,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 'auto',
      marginRight: 2,
    },
    lockIcon: {
      width: 12,
      height: 12,
    },
    lockIconText: {
      fontSize: 10,
      color: '#6B7280',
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
