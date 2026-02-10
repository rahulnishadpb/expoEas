import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    inputContainer: {
      marginTop: 0,
      marginBottom: -20,
    },
    errorContainer: {
      marginTop: 0,
    },
    oldValueContainer: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 5,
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
}
export default createStyles;

