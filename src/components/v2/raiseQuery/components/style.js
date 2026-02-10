import {Platform, StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    cardWrapper: {
      position: 'relative',
      marginHorizontal: 20,
      marginVertical: 4,
      marginTop: 20,
    },
    cardContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 10,
      padding: 12,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.15,
      shadowRadius: 3,
      elevation: 2,
      zIndex: 2,
      borderWidth: 1,
      borderColor: Colors.CARD_BORDER,
    },
    selectedCardContainer: {
      borderColor: Colors.BLUE_D1,
      borderWidth: 2,
    },
    categoryTag: {
      position: 'absolute',
      alignSelf: 'flex-start',
      top: -14,
      left: 3,
      borderTopLeftRadius: 4,
      borderTopRightRadius: 4,
    },
    categoryTagText: {
      fontSize: 10,
      fontWeight: '600',
      color: Colors.V2_Text,
      padding: 3,
    },

    // Policy Title
    policyTitleText: {
      fontSize: 15,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      marginBottom: 8,
      marginTop: 4,
    },

    // Logo and Details Row
    logoDetailsRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    },
    providerSection: {
      backgroundColor: 'white',
      borderRadius: 6,
      padding: 6,
      width: 110,
      marginRight: 12,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    providerLogo: {
      width: 100,
      height: 45,
    },
    detailsSection: {
      flex: 1,
      marginRight: 8,
    },
    arrowContainer: {
      position: 'absolute',
      top: 12,
      right: 12,
      justifyContent: 'center',
      alignItems: 'center',
      width: 32,
      height: 32,
      backgroundColor: '#EFF6FF',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#DBEAFE',
      zIndex: 3,
      ...Platform.select({
        ios: {
          shadowColor: '#3B82F6',
          shadowOffset: {width: 0, height: 1},
          shadowOpacity: 0.08,
          shadowRadius: 3,
        },
        android: {
          elevation: 1,
        },
      }),
    },
    arrowIcon: {
      fontSize: 20,
      color: '#3B82F6',
      fontWeight: '700',
      marginLeft: 2,
    },
    providerNameText: {
      fontSize: 13,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginBottom: 6,
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 3,
    },
    detailLabel: {
      fontSize: 11,
      color: Colors.GRAY1,
      fontWeight: '500',
    },
    detailValue: {
      fontSize: 11,
      color: Colors.V2_Text,
      fontWeight: '500',
      textAlign: 'right',
      flex: 1,
      marginLeft: 6,
    },
    statusText: {
      color: Colors.GREEN,
      fontWeight: '600',
    },

    // Radio Button
    radioButton: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: Colors.GRAY1,
      backgroundColor: Colors.WHITE,
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 10,
    },
    radioButtonTopRight: {
      position: 'absolute',
      top: 12,
      right: 12,
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2,
      borderColor: Colors.GRAY1,
      backgroundColor: Colors.WHITE,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 3,
    },
    radioButtonSelected: {
      borderColor: Colors.BLUE_D1,
      backgroundColor: Colors.BLUE_D1,
    },
    checkmark: {
      color: 'white',
      fontSize: 12,
      fontWeight: 'bold',
      textAlign: 'center',
      lineHeight: 18,
    },
  });
};

export default createStyles;
