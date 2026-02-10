import {Platform, StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    cardWrapper: {
      marginHorizontal: 20,
      marginVertical: 6,
      marginTop: 25,
    },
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
    issueNameText: {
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
    providerSection: {
      backgroundColor:'white',
      borderRadius: 7,
      padding: 8,
      width: 120,
      marginRight: 30,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    providerSectionSkeleton: {
      backgroundColor: Colors.LIGHT_GRAY,
      opacity: 0.6,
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
   // Details Section - Plan Name, Ticket ID, Status
    detailsSection: {
      flex: 1,
      alignItems: 'flex-start',
    },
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
    ticketIdText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.V2_Text,
      marginBottom: 8,
    },

    // Status Button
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

    // Chevron Container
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
    issueNameRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItem: 'center',
    },
    planNameSection: {
      width: '40%',
      justifyContent: 'center',
    },
    text1: {
      fontSize: 12,
      fontWeight: '500',
      color: Colors.GRAY25,
    },
    providerLogoRow: {
      flexDirection: 'row',
      alignItem: 'center',
      justifyContent: 'space-between',
      ...padding('1.5%', '0%', '0%', '0%'),
      ...margin('1.5%', '0%', '0%', '0%'),
    },
    greyline: {
      borderBottomWidth: 1,
      borderColor: Colors.LIGHT_GRAY1,
    },
    bottomRow: {
      flexDirection: 'row',
      ...padding('1.5%', '1.5%', '0%', '1.5%'),
      ...margin('1.5%'),
      justifyContent: 'space-between',
    },
    statusContainer: {
      borderRadius: 20,
      backgroundColor: Colors.LIGHT_GREEN11,
      width: '45%',
      ...padding('2.5%'),
    },
    statusText: {
      fontSize: 14,
      fontWeight: '400',
      textAlign: 'center',
      color: Colors.GREEN7,
    },
    ...generateBoxTopShadowStyle(2, -2, '#a9c8ff', 0.3, 5, 5, '#a9c8ff'),
  });
};
export default createStyles;
