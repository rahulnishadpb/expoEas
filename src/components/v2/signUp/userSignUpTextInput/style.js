import getColors from '../../../../utilities/Color';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    inputContainer: {
      ...margin('1.5%'),
      ...padding('1.5%'),
    },
    mainContainer: {
      backgroundColor: Colors.WHITE,
      borderWidth: 2,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      borderRadius: 10,
      padding: 18,
      backgroundColor: Colors.WHITE,
    },
    labelText:{
        color:Colors.V2_Text,
        fontSize:16,
        fontWeight:'400',
       marginBottom:10
    },
    ...generateBoxTopShadowStyle(2, -4, '#a9c8ff', 0.7, 5, 5, '#a9c8ff'),
  });
};
export default createStyles;
