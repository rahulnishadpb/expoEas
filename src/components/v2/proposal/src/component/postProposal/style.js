import {StyleSheet} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      borderRadius: 8,
      marginBottom: 30,
      shadowColor: Colors.BLUE1,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.26, 
      shadowRadius: 16,
      elevation: 6, 
      backgroundColor: Colors.WHITE,
      margin: 10,
      padding: 10,
    }
  });
}
export default createStyles;
