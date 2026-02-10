import getColors from '../../../utilities/Color';
const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    homeMainContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    homeThemeSection: {
      marginHorizontal: 16,
      marginBottom: 16,
    },
    homeUserName: {
      marginTop: 6,
      fontSize: 20,
      fontWeight: '700',
      textAlign: 'left',
      color: Colors.V2_Text,
    },
  });
};
export default createStyles;

