const {StyleSheet, Platform} = require('react-native');

import getColors from '../../../utilities/Color';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  rippleBar: {
    width: '90%',
    borderWidth: 1,
    borderColor: Colors.GRAY_LINE,
    position: 'absolute',
    bottom: '45%',
    left: '45%',
  },
});
}
export default createStyles;