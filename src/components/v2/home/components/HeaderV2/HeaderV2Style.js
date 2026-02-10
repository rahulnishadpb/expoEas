import getColors from '../../../../../utilities/Color';
const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      marginBottom: 10,
    },
    logo: {
      height: 40,
      width: 40,
    },
    iconSection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconBox: {
      padding: 5,
    },
    themeLogo: {
      height: 24,
      width: 24,
    },
  });
};
export default createStyles;

