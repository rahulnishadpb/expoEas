import {StyleSheet, Platform} from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = (darkMode = false) => {
  const Colors = getColors(); // assumes getColors accepts darkMode
  return StyleSheet.create({
    inputMainContainer: {
      width: '100%',
      alignSelf: 'center',
      marginBottom: 25,
    },
    staticTopLabel: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.PRIMARY_TEXT,
      // marginBottom: 6,
      marginLeft: 5,
    },
    countryFlagLogo: {
      width: 20,
      height: 16,
      marginRight: 6,
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
    modalContainer: {
      flex: 1,
      backgroundColor: Colors.BACKGROUND,
      paddingTop: Platform.OS === 'ios' ? 60 : 30,
    },
    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingBottom: 10,
    },
    backIcon: {
      width: 28,
      height: 28,
      tintColor: Colors.BLUE_D1,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginLeft: 16,
      color: Colors.PRIMARY_TEXT,
    },
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.BLUE_D1,
      borderRadius: 8,
      margin: 16,
      paddingHorizontal: 10,
    },
    searchIcon: {
      width: 20,
      height: 20,
      tintColor: Colors.GRAY1,
      marginRight: 10,
    },
    searchInput: {
      flex: 1,
      height: 40,
      fontSize: 16,
      color: Colors.PRIMARY_TEXT,
    },
    countryItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderBottomWidth: 0.5,
      borderBottomColor: Colors.GRAY3,
    },
    countryDetails: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    countryText: {
      marginLeft: 10,
      fontSize: 15,
      color: Colors.PRIMARY_TEXT,
    },
    boxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.BLUE_D1,
      borderRadius: 8,
      paddingHorizontal: 10,
      height: 55,
      backgroundColor: Colors.WHITE,
    },
    countryCodeContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 8,
    },
    countryCodeText: {
      fontSize: 16,
      color: Colors.GRAY1,
      marginHorizontal: 4,
    },
    chevronImg: {
      height: 12,
      width: 12,
      resizeMode: 'contain',
    },
    dividerLine: {
      height: 20,
      width: 1,
      backgroundColor: Colors.GRAY1,
      marginHorizontal: 8,
    },
    whatsappInput: {
      flex: 1,
      fontSize: 16,
      color: Colors.V2_Text,
    },
    inputWrapper: {
      width: '100%',
      // marginBottom: 18,
    },
    inlineTitle: {
      alignSelf: 'flex-start',
      fontSize: 13,
      fontWeight: '500',
      color: Colors.BLUE_D1,
      position: 'absolute',
      top: -10,
      left: 10,
      zIndex: 111,
      backgroundColor: Colors.WHITE,
      paddingHorizontal: 8,
      // paddingVertical: 8,
    },
  });
};

export default createStyles;
