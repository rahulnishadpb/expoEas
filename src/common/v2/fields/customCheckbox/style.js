import {margin, padding} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    checkboxContainer: {
      flexDirection: 'column',
      ...margin(8, 0),
    },
    checkboxButtonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    checkboxOuter: {
      width: 25,
      height: 25,
      borderRadius: 5,
      borderWidth: 2,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkboxInner: {
      fontSize: 15,
      fontWeight: 'bold',
    },
    checkboxLabel: {
      fontSize: 16,
      color: Colors.V2_Text,
      fontWeight: '500',
      ...margin(0, 10),
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
  });
};

export default createStyles;
