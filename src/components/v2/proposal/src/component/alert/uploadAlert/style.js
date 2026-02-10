import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../utilities/Color';

export default function createStyles() {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      backgroundColor: Colors.WARNING_LIGHT,
      padding: 12,
      borderRadius: 6,
      marginTop: 12,
    },
    text: {
      color: Colors.TEXT_PRIMARY,
      fontSize: 14,
    },
    boldText: {
      fontWeight: '600',
      color: Colors.TEXT_PRIMARY,
    },
  });
}
