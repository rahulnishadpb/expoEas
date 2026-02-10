import getColors from '../../../../utilities/Color';
import {
  generateboxBottomShadowStyle,
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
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
