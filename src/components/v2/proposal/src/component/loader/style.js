import { StyleSheet } from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};

export default createStyles;
