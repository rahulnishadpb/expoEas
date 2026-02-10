import getColors from '../../../../../utilities/Color';
import {margin, padding} from '../../../../../utilities/Style';
const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  inputMainContainer: {
    width: '100%',
  },
  input: {
    height: 55,
    fontSize: 16,
    ...padding('5%'),
    borderRadius: 6,
    borderWidth: 1,
    color:Colors.V2_Text,
    borderColor: Colors.GRAY_LINE,
    backgroundColor: Colors.WHITE,
  },
  inputSuccess: {
    height: 55,
    fontSize: 16,
    ...padding('5%'),
    borderRadius: 6,
    borderWidth: 1,
    color:Colors.V2_Text,
    borderColor: Colors.GREEN,
    backgroundColor: Colors.WHITE,
  },
  inputError: {
    height: 55,
    fontSize: 16,
    ...padding('5%'),
    borderRadius: 6,
    borderWidth: 1,
    color:Colors.V2_Text,
    borderColor: Colors.RED,
    backgroundColor: Colors.WHITE,
  },
  errorMessage: {
    fontSize: 11,
    color: Colors.RED,
  },
  SuccessrMessage: {
    fontSize: 11,
    color: Colors.GREEN,
  },
});
}
export default createStyles;