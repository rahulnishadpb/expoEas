import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      marginTop: 10,
      marginBottom: -10,
    },
    errorContainer: {
      // Empty for now, can be extended if needed
    },
    oldValueContainer: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 8,
    },
    oldValueLabel: {
      color: Colors.TEXT_PRIMARY,
    },
    oldValueText: {
      color: Colors.BLUE1,
      textDecorationStyle: 'solid',
      textDecorationLine: 'underline',
    },
  });
};

export default createStyles;
