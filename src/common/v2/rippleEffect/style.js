import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  container: {
    width: 25,
    height: 25,
    borderRadius: 50,
    borderWidth: 1,
    backgroundColor: Colors.WHITE,
    borderColor: Colors.GRAY_LINE,
    justifyContent: 'center',
    alignItems: 'center',
    left: 5,
    position: 'absolute',
  },
  ripple: {
    width: 35,
    height: 35,
    borderRadius: 40,
    backgroundColor: Colors.GREEN,
  },
});

}
export default createStyles;
