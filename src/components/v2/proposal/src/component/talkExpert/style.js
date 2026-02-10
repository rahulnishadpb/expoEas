import {StyleSheet} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    talkToExprt: {

    },
    clBtnHed: {
      borderColor: Colors.CHECK_BLUE,
      borderWidth:2,
      borderRadius: 5,
      padding: 4
    }
    
  });
}
export default createStyles;
