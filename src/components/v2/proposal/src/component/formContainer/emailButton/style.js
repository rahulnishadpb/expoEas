import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../utilities/Color';

export default function createStyles() {
  const Colors = getColors();

  return StyleSheet.create({
    infoText: {
      textAlign: 'center',
      marginBottom: 10,
      fontSize: 14,
      color: Colors.TEXT_PRIMARY,
    },
    successText: {
      color: Colors.GREEN,
    },
    buttonContainer: {
      alignItems: 'center',
      marginTop: 10,
    },
    button: {
      backgroundColor: Colors.BLUE1,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 5,
    },
    disabledButton: {
      backgroundColor: Colors.DISABLE_GRAY,
    },
    buttonText: {
      color: Colors.WHITE,
      fontSize: 16,
    },
  });
}
