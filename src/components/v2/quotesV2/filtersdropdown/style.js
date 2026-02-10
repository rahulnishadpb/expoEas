import {margin, padding} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  container: {
    marginVertical: 10,
    paddingHorizontal: 10,
    backgroundColor:Colors.BG_DARK,
    borderRadius: 4,
    borderColor: Colors.CARD_BORDER,
    borderWidth: 1,
    width: '96%',
  },
  button: {
    height: 40,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.V2_Text,
    marginRight: 10,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  chevronImg:{
    height: 10,
    width: 10,
    position: 'relative',
  },
  dropdown: {
    backgroundColor: Colors.WHITE,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: 4,
    borderColor:Colors.BORDER2,
    borderWidth: 1,
    ...padding('5%', '2.5%'),
  },
  option: {
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  optionText: {
    fontSize: 12,
    color: Colors.V2_Text,
    fontWeight: '600',
  },
});
}
export default createStyles;