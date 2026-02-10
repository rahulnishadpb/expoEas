import {StyleSheet} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      padding: 10,
      backgroundColor: Colors.BG_LIGHT,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: Colors.BORDER_LIGHT,
      marginBottom: 20,
    },
  });
}
export default createStyles;
