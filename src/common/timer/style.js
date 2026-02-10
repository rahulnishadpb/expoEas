// styles.js

import { StyleSheet } from 'react-native';
import getColors from '../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#eff8f1',
      padding: '2.5%',
      flexDirection: 'row',
    },
    timerText: {
      fontSize: 14,
      color: Colors.RED,
      fontWeight: '700',
    },
    timerText1: {
      fontSize: 14,
      color: Colors.V2_Text,
      fontWeight: '500',
    },
    buttonContainer: {
      flexDirection: 'row',
      marginTop: 20,
    },
  });
}
export default createStyles;