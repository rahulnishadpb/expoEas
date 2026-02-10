import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../utilities/Color';

export default function createStyles() {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
      backgroundColor: Colors.WHITE,
    },
    lottie: {
      width: 250,
      height: 250,
      marginBottom: 20,
    },
    message: {
      textAlign: 'center',
      fontSize: 16,
      color: Colors.TEXT_PRIMARY,
      marginBottom: 16,
    },
    retryBtn: {
      backgroundColor: Colors.BLUE1,
      paddingHorizontal: 24,
      paddingVertical: 10,
      borderRadius: 6,
    },
    retryText: {
      color: Colors.WHITE,
      fontWeight: '600',
    },
  });
}
