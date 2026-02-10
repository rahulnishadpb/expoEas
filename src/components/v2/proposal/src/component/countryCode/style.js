import { StyleSheet } from 'react-native';
import getColors from '../../../../../../utilities/Color';

export default function createStyles() {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      backgroundColor: Colors.WHITE,
      padding: 10,
      elevation: 5,
      borderRadius: 10,
      margin: 10,
      shadowColor: Colors.BLACK,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    input: {
      borderWidth: 1,
      borderColor: Colors.BORDER_COLOR,
      padding: 10,
      borderRadius: 8,
      marginBottom: 10,
      backgroundColor: Colors.WHITE,
      color: Colors.TEXT_PRIMARY,
    },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: Colors.BORDER_LIGHT,
    },
    flagSection: {
      marginRight: 10,
    },
    flagImage: {
      width: 24,
      height: 16,
      resizeMode: 'contain',
    },
    countryText: {
      fontSize: 16,
      color: Colors.TEXT_PRIMARY,
    },
  });
}
