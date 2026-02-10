const {StyleSheet} = require('react-native');
const { default: getColors } = require('../../../utilities/Color');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  backdrop: {
    flex: 1,
    width: '100%',
    backgroundColor: '#253857',
    opacity: 0.9,
  },
  verifyEmailScreenSection:{
      width: '95%',
      marginHorizontal: '2.5%',
      marginVertical: '5%',
  },
});
}
export default createStyles;