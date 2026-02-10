import {StyleSheet} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    errorMsg: {
      fontSize: 12,
      color: Colors.RED,
      fontWeight: '500',
      marginTop: 5,
    },
  });
};
export default createStyles;
