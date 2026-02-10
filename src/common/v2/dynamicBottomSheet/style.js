import getColors from '../../../utilities/Color';

const {StyleSheet} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    background: {
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    },
    handle: {
      backgroundColor: '#ccc',
      width: 40,
      height: 4,
      borderRadius: 2,
      alignSelf: 'center',
      marginVertical: 10,
    },
    content: {
      padding: 20,
      paddingBottom: 120, // Ensure space above bottom tab
    },
  });
};
export default createStyles;
