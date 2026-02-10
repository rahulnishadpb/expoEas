import {StyleSheet} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    OptionaTag:{
      fontSize:13
    }
  });
}
export default createStyles;
