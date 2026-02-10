import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    ocrIcon: {
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 25,
      backgroundColor: Colors.GRAY20,
      elevation: 2,
      shadowColor: Colors.BLACK,
      shadowOpacity: 0.2,
      shadowOffset: { width: 0, height: 1 },
      shadowRadius: 2,
    },
  });
};
export default createStyles;
