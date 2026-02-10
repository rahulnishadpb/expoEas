import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    // Card Wrapper with Category Tag
    cardWrapper: {
      position: 'relative',
      marginHorizontal: 20,
      marginVertical: 6,
      marginTop: 25,
    },

    // Main Card Container
    cardContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 12,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
      zIndex: 2,
      borderWidth: 1,
      borderColor: Colors.CARD_BORDER,
    },

    // Category Tag (top badge)
    categoryTag: {
      position: 'absolute',
      alignSelf: 'flex-start',
      top: -20,
      left: 3,
      borderTopLeftRadius: 4,
      borderTopRightRadius: 4,
    },
    categoryTagText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.V2_Text,
      padding: 3,
    },

    // Title
    titleText: {
      fontSize: 14,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      marginBottom: 12,
      marginTop: 8,
    },

    // Logo and Details Row
    logoDetailsRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },

    // Provider Logo Section
    providerSection: {
      backgroundColor: 'white',
      borderRadius: 7,
      padding: 8,
      width: 120,
      marginRight: 30,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    providerLogo: {
      width: 110,
      height: 50,
    },
    logoSkeleton: {
      width: 110,
      height: 50,
      backgroundColor: Colors.LIGHT_GRAY,
      borderRadius: 8,
      opacity: 0.8,
      justifyContent: 'center',
      alignItems: 'center',
    },

    // Details Section
    detailsSection: {
      flex: 1,
      alignItems: 'flex-start',
    },

    // Plan Name Row with Chevron
    planNameRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      marginBottom: 4,
    },
    planNameText: {
      fontSize: 12,
      fontWeight: '500',
      color: Colors.V2_Text,
      flex: 1,
    },

    // Sub Text (Plan Name, Ticket ID equivalent)
    subText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.V2_Text,
      marginBottom: 8,
    },

    // Status Button (Cover Amount / View Transaction)
    statusButtonContainer: {
      backgroundColor: '#F5F5F5',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#E0E0E0',
    },
    statusButtonText: {
      fontSize: 10,
      fontWeight: '500',
      color: 'black',
    },

    // Chevron
    chevronContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 8,
      alignSelf: 'center',
    },
    chevronIcon: {
      fontSize: 20,
      color: '#0065ff',
      fontWeight: 'bold',
    },
    chevronDisabled: {
      color: '#ccc',
    },

    // Transaction Row - Always Visible
    transactionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 16,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: Colors.BORDER2,
    },
    transactionLeft: {
      flex: 1,
    },
    transactionRight: {
      alignItems: 'flex-end',
    },
    amountText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginBottom: 2,
    },

    // Transaction List Section (expandable)
    transactionListContainer: {
      marginTop: 12,
      borderTopWidth: 1,
      borderTopColor: Colors.BORDER2,
      paddingTop: 12,
    },

    // Legacy styles for TransactionList component
    greyline: {
      borderBottomWidth: 1,
      borderColor: Colors.BORDER2,
      ...margin('0.5%', 0),
      width: '100%',
    },
    verticleLine: {
      height: '60%',
      alignItems: 'center',
      width: 1,
      backgroundColor: Colors.BORDER2,
    },
    textUnderLineSuccess: {
      borderBottomWidth: 1,
      borderColor: Colors.GREEN7,
    },
    textUnderLineFailed: {
      borderBottomWidth: 1,
      borderColor: Colors.RED3,
    },
    transactionSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      ...margin('1.5%'),
    },
    successTransactionSection: {
      backgroundColor: Colors.LIGHT_GREEN,
    },
    rowSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    text: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.V2_Text,
      ...margin('1.5%'),
      ...padding('0.5%'),
    },
    text1: {
      color: Colors.V2_Text,
      fontSize: 13,
      fontWeight: '600',
      ...margin('1.5%'),
      ...padding('0.5%'),
    },
    transText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.V2_Text,
      textAlign: 'center',
      ...margin('0.5%', '0.5%', '0.5%', '1.5%'),
    },
    viewText: {
      fontSize: 12,
      fontWeight: '500',
      color: Colors.BLUE_D1,
    },
    lessText: {
      fontSize: 12,
      fontWeight: '500',
      color: Colors.BLUE_D1,
      marginLeft: 4,
    },
    statusSuccessText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.GREEN7,
      textAlign: 'right',
    },
    statusFailedText: {
      fontSize: 12,
      fontWeight: '300',
      color: Colors.RED3,
      textAlign: 'right',
    },
    transSection: {
      width: '30%',
      alignItems: 'flex-start',
    },
    amounttext: {
      fontSize: 11,
      color: Colors.V2_Text,
      fontWeight: '600',
    },
    firstCol: {
      ...margin('1.5%'),
      ...padding('0.5%'),
    },
    dateText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.GRAY1,
      marginBottom: 4,
    },
    pgNameText: {
      fontSize: 11,
      fontWeight: '500',
      color: Colors.NAVY1,
      marginBottom: 8,
    },

    // Status Badge Styles
    statusBadge: {
      paddingHorizontal: 12,
      paddingVertical: 5,
      borderRadius: 14,
    },
    successBadge: {
      backgroundColor: '#E8F5E9',
    },
    failureBadge: {
      backgroundColor: '#FFEBEE',
    },
    statusBadgeText: {
      fontSize: 11,
      fontWeight: '600',
    },
    successBadgeText: {
      color: Colors.GREEN7,
    },
    failureBadgeText: {
      color: Colors.RED3,
    },

    statusSection: {
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    secondCol: {
      ...margin('1.5%'),
      ...padding('0.5%'),
    },
    noDataSection: {
      justifyContent: 'center',
      ...margin('1.5%'),
      ...padding('1.5%'),
    },
    txtText: {
      fontSize: 11,
      color: Colors.V2_Text,
      fontWeight: '600',
    },
    txtText1: {
      fontSize: 10,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    ...generateBoxTopShadowStyle(2, -2, '#a9c8ff', 0.3, 5, 5, '#a9c8ff'),
  });
};

export default createStyles;
