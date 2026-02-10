import getColors from '../../../../../utilities/Color';
import { margin } from '../../../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  HtmlMainContainer: {
    flexDirection: 'row',
    ...margin(10,16,5,16)
  },
 
});
}
export default createStyles