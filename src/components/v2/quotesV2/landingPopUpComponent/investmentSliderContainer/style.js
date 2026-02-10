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
    headerContainer: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.BLUE22,
      ...padding('2.5%'),
    },
    headerText: {
      textAlign: 'center',
      color: Colors.V2_Text,
      fontSize: 13,
      fontWeight: '600',
    },
    text1: {
      textAlign: 'center',
      color: Colors.V2_Text,
      fontSize: 18,
      fontWeight: '500',
    },
    arrowIcon: {height: 20, width: 20},
    mainContainer: {
      justifyContent: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.WHITE,
      ...padding('2.5%', '5%'),
    },
    mainContainer2: {
      backgroundColor: Colors.WHITE,
      // ...padding('1.5%'),
      ...margin('1.5%'),
    },
    premiumButton: {
      width: '95%',
      borderRadius: 5,
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      ...padding('5%', '2.5%'),
      ...margin('2.5%', '2.5%'),
    },
    disabledButton: {
      opacity: 0.5,
    },
    premiumValueText: {
      color: 'white',
      textAlign: 'center',
      fontSize: 12,
      fontWeight: 'bold',
    },
    providerLogoImg: {
      height: 100,
      width: 100,
      resizeMode: 'contain',
    },
    lineText: {
      color: Colors.V2_Text,
      fontSize: 16,
      fontWeight: '400',
    },

    // investment frequency style start
    tabsContainer: {
      ...padding('0.5%'),
      ...margin('1.5%'),
      justifyContent: 'center',
    },
    tabContainer: {
      flexDirection: 'row',
    },
    filterContainer: {
      borderWidth: 0.5,
      borderRadius: 20,
      marginHorizontal: 3,
      marginBottom: 4,
      borderColor: Colors.BLUE_THEME,
      justifyContent: 'center',
      alignItems: 'center',
    },
    filter1Container: {
      borderWidth: 0.5,
      borderRadius: 20,
      marginHorizontal: 3,
      marginBottom: 4,
      backgroundColor: Colors.BLUE_THEME,
      borderColor: Colors.BLUE_THEME,
      justifyContent: 'center',
      alignItems: 'center',
    },
    filterText: {
      color: Colors.BLUE_THEME,
      fontSize: 13,
      fontWeight: '400',
      ...padding(5),
    },
    filter1Text: {
      color: 'white',
      fontSize: 13,
      fontWeight: '400',
      ...padding(5),
    },
    ...(Platform.OS == 'ios' &&
      generateBoxTopShadowStyle(
        2,
        -2,
        Colors.TALK_SHADOW,
        0.8,
        5,
        5,
        Colors.TALK_SHADOW,
      )),
    // investment frequency style ends
  });
};
export default createStyles;
