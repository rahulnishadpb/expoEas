import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';
const Colors = getColors();

/**
 * Webview styles applies here.
 */
export default StyleSheet.create({
  flex1: {
    flex: 1,
  },
  flex1WithBG: {
    flex: 1,
    backgroundColor: Colors.LIGHT_BLUE,
  },
});
