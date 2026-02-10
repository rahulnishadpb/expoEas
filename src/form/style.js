import {
  generateboxBottomShadowStyle,
  margin,
  padding,
} from '../utilities/Style';
import getColors from '../utilities/Color';

const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    detailsSection: {
      ...margin('2.5%'),
      ...padding('2.5%'),
    },
    selectText: {
      color: Colors.V2_Text,
      fontSize: 16,
      fontWeight: '400',
    },
    genderContainer: {
      flexDirection: 'row',
      ...margin('0%', '2.5%', '0%', '2.5%'),
      ...padding('0%', '2.5%', '0%', '2.5%'),
    },
    optionCard: {
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      borderRadius: 10,
      padding: 10,
      backgroundColor: Colors.WHITE,
      width: 103,
      height: 108,
      marginRight: 15,
    },
    selectedCard: {
      borderColor: Colors.SELECT_BLUE,
    },
    iconImg: {
      width: 50,
      height: 50,
      marginBottom: 8,
    },
    optionText: {
      fontSize: 14,
      color: Colors.V2_Text,
    },
    selectedText: {
      fontWeight: 'bold',
      color: Colors.SELECT_BLUE,
    },
    inputContainer: {
      marginLeft: 20,
      marginTop: 4,
    },
    dobInputContainer: {
      backgroundColor: Colors.WHITE,
      borderWidth: 2,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      borderRadius: 10,
      ...padding('4.5%'),
      ...margin('1.5%', '4.5%', '1.5%', '4.5%'),
      backgroundColor: Colors.WHITE,
    },
    mainContainer: {
      backgroundColor: Colors.WHITE,
      borderWidth: 2,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      borderRadius: 10,
      // ...padding('1.5%','1.5%','1.5%','1.5%'),
      // ...margin('1.5%', '4.5%', '1.5%', '4.5%'),
      ...(Platform.OS === 'ios'
        ? {...padding('4.5%'), ...margin('1.5%', '4.5%', '1.5%', '4.5%')}
        : {
            ...padding('1.5%', '1.5%', '1.5%', '1.5%'),
            ...margin('1.5%', '4.5%', '1.5%', '4.5%'),
          }),
      backgroundColor: Colors.WHITE,
    },
    labelText: {
      color: Colors.V2_Text,
      fontSize: 15,
      fontWeight: '400',
    },
    errorMsg: {
      color: Colors.RED,
      fontSize: 12,
      marginLeft: 20,
      marginTop: 6,
    },
    inputStyle: {
      fontSize: 14,
      color: Colors.V2_Text,
    },
    ...generateboxBottomShadowStyle(
      -2,
      8,
      Colors.TALK_SHADOW,
      0.05,
      6,
      5,
      Colors.TALK_SHADOW,
    ),
  });
};
export default createStyles;
