import getColors from '../../../utilities/Color';

const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
    },
    svg: {
      position: 'absolute',
    },
    imageContainer: {
      position: 'absolute',
      left: '20%',
      top: '25%',
    },
    centerImage: {
      width: '80%',
      height: '80%',
    },
    displayContainer: {
      position: 'absolute',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 5,
      borderColor: Colors.WHITE,
      bottom: -15, // Adjust this value to position the percentage display
    },
    displayText: {
      color: Colors.WHITE,
      fontWeight: 'bold',
      textAlign: 'center',
      includeFontPadding: false,
      textAlignVertical: 'center',
    },
  });
};
export default createStyles;
