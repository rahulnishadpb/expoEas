import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    verifyPopupContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    backdrop: {
      flex: 1,
      width: '100%',
      backgroundColor: '#253857',
      opacity: 0.9,
    },
  });
};
export default createStyles;
