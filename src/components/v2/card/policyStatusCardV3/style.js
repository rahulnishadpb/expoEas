import {StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    cardWrapper: {
      position: 'relative',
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
    policyName: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      marginBottom: 8,
    },
    mainContentRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 2,
    },
    providerSection: {
      backgroundColor: 'white',
      borderRadius: 7,
      padding: 10,
      width: 120,
      marginRight: 30,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    providerLogo: {
      width: 110,
      height: 50,
    },
    providerLogoPlaceholder: {
      width: 110,
      height: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    detailsColumn: {
      flex: 2,
      justifyContent: 'center',
    },
    detailText: {
      fontSize: 11,
      color: Colors.V2_Text,
      marginBottom: 2,
      lineHeight: 18,
    },
    coverRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 4,
    },
    coverArrowContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    coverArrowImage: {
      width: 12,
      height: 12,
    },
    expiryContainer: {
      alignSelf: 'flex-start',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 16,
      marginTop: 8,
    },
    expiryText: {
      fontSize: 11,
      fontWeight: '600',
      textAlign: 'left',
    },
  });
};

export default createStyles;
