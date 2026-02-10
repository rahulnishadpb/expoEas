import getColors from '../../../../utilities/Color';
import { margin } from '../../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  titleMainContainer: {
    ...margin('2.5%','5%'),
    fontSize: 15,
    fontWeight: '500',
    color: Colors.V2_Text,
  },
});
}
export default  createStyles;