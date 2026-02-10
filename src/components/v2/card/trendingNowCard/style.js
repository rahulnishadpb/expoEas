import {Dimensions, StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';
const {height, width} = Dimensions.get('window');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  coroselImg: {
    height: parseInt(height * 0.23),
    width: parseInt(width * 0.8),
    borderRadius: 10,
    marginLeft: '20'
  },
});
}
export default createStyles;
