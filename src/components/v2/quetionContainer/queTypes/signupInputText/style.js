
import getColors from '../../../../../utilities/Color';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
      ...padding('5%', '2.5%', 0),
    },
      ...generateBoxTopShadowStyle(2, -4, '#a9c8ff', 0.7, 5, 5, '#a9c8ff'),
  });
  
};
export default createStyles;
