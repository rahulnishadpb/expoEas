import { StyleSheet, Platform, Dimensions } from 'react-native';
import getColors from '../../../utilities/Color';

const { width } = Dimensions.get('window');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    // Travel Compare Button
    travelCompareButton: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      alignItems: 'center',
    },
    compareButton: {
      backgroundColor: Colors.BLUE10 || '#007AFF',
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 8,
      minWidth: 120,
      alignItems: 'center',
      justifyContent: 'center',
      ...Platform.select({
        ios: {
          shadowColor: Colors.BLACK,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    compareButtonDisabled: {
      opacity: 0.5,
      backgroundColor: Colors.LIGHT_GRAY || '#E0E0E0',
    },
    compareButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
    },

    // Modal
    modalBackdrop: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    backdropTouchable: {
      flex: 1,
    },
    compareContainerBottom: {
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      maxHeight: '70%',
      ...Platform.select({
        ios: {
          shadowColor: Colors.BLACK,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 10,
        },
      }),
    },
    travelComparisonType: {
      maxHeight: '60%',
    },

    // Compare Container Left
    compareContainerLeft: {
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    compareHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    compareSelectedTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: Colors.V2_Text || Colors.BLACK,
    },
    closeIcon: {
      width: 24,
      height: 24,
      tintColor: Colors.V2_Text || Colors.BLACK,
    },
    headerCloseButton: {
      width: 32,
      height: 32,
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerCloseIcon: {
      fontSize: 28,
      color: '#666',
      fontWeight: '300',
      lineHeight: 28,
    },

    // Compare Body
    compareBodyContainer: {
      marginBottom: 12,
      height: 120,
    },
    flatListContent: {
      paddingRight: 16,
      alignItems: 'flex-start',
    },
    planItemContainer: {
      width: width * 0.75,
      minHeight: 500,
      marginRight: 12,
      borderRadius: 12,
      overflow: 'hidden',
      ...Platform.select({
        ios: {
          shadowColor: Colors.BLACK,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        android: {
          elevation: 3,
        },
      }),
    },
    planItemGradient: {
      padding: 12,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: Colors.LIGHT_GRAY || '#E0E0E0',
      margin:4,
      // minHeight: 120,
    },
    planItemInner: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    brandLogo: {
      width: 50,
      height: 50,
      marginRight: 12,
      borderRadius: 8,
      backgroundColor: Colors.WHITE,
      justifyContent: 'center',
      alignItems: 'center',
    },
    brandLogoImage: {
      width: 40,
      height: 40,
    },
    brandCardInfo: {
      flex: 1,
      marginRight: 8,
    },
    brandTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text || Colors.BLACK,
      marginBottom: 4,
    },
    brandSubTitle: {
      fontSize: 12,
      color: Colors.GRAY_TEXT || '#666',
      marginBottom: 2,
    },
    brandNumberTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.BLUE10 || '#007AFF',
      marginTop: 4,
    },
    removeButton: {
      width: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 4,

      position: 'absolute',
      right: -10,
      top: -10,
    },
    removeIcon: {
      width: 16,
      height: 16,
      tintColor: Colors.V2_Text || Colors.BLACK,
    },

    // Add More Button
    addCompareContainer: {
      width: width * 0.75,
      marginRight: 12,
      borderRadius: 12,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: Colors.LIGHT_GRAY || '#E0E0E0',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      backgroundColor: Colors.WHITE,
    },
    addMoreButton: {
      fontSize: 32,
      fontWeight: '300',
      color: Colors.BLUE10 || '#007AFF',
      marginBottom: 4,
    },
    addMoreText: {
      fontSize: 14,
      color: Colors.BLUE10 || '#007AFF',
      fontWeight: '500',
    },

    // Selected Count
    compareSelectedVal: {
      fontSize: 14,
      color: Colors.GRAY_TEXT || '#666',
      textAlign: 'center',
      marginBottom: 12,
    },

    // Compare Container Right
    compareContainerRight: {
      paddingHorizontal: 16,
      paddingBottom: Platform.OS === 'ios' ? 34 : 16,
      borderTopWidth: 1,
      borderTopColor: Colors.LIGHT_GRAY || '#E0E0E0',
      paddingTop: 16,
    },
    compareButtonGroup: {
      flexDirection: 'row',
      gap: 12,
    },
    compareNowButton: {
      width: '100%',
      backgroundColor: Colors.ORANGE || '#f9491f',
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      ...Platform.select({
        ios: {
          shadowColor: Colors.BLACK,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    compareNowButtonDisabled: {
      opacity: 0.3,
      backgroundColor: Colors.ORANGE || '#E0E0E0',
    },
    compareNowButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
    },
    closeButton: {
      paddingVertical: 14,
      paddingHorizontal: 24,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: Colors.LIGHT_GRAY || '#E0E0E0',
      backgroundColor: Colors.WHITE,
      alignItems: 'center',
      justifyContent: 'center',
    },
    closeButtonText: {
      color: Colors.V2_Text || Colors.BLACK,
      fontSize: 16,
      fontWeight: '500',
    },

    // Compare Toggle Button
    compareToggleButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.BLUE10 || '#007AFF',
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      marginHorizontal: 16,
      marginVertical: 8,
      ...Platform.select({
        ios: {
          shadowColor: Colors.BLACK,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    compareToggleButtonActive: {
      backgroundColor: Colors.BLUE_D1 || '#0051D5',
    },
    compareToggleButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
      marginRight: 8,
    },
    arrowIcon: {
      color: Colors.WHITE,
      fontSize: 18,
      fontWeight: 'bold',
    },
  });
};

export default createStyles;

