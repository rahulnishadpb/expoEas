import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      flex: 1,
    },
    label: {
      fontSize: 13,
      fontWeight: '400',
      color: Colors.BLACK,
    },
    htmlContent: {
      flex: 1,
    },
    htmlText: {
      fontSize: 13,
      color: '#333',
    },
  });
}
export default createStyles;
