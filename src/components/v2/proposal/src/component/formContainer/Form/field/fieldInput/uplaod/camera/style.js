import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    iconWrapper: {
      width: 30,
      height: 30,
      backgroundColor: Colors.GRAY20,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 2,
      shadowColor: Colors.BLACK,
      shadowOpacity: 0.2,
      shadowOffset: { width: 1, height: 1 },
      shadowRadius: 2,
    },
  });
};
export default createStyles;
