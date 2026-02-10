import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    labelContainer: {
      borderTopColor: Colors.GRAY1,
      borderTopWidth: 1,
      flexDirection: 'row',
      marginTop: 15,
    },

    labelText: {
      marginTop: -11,
      backgroundColor: Colors.WHITE,
      fontWeight: 700,
      fontSize: 16,
      color: Colors.BLACK,
      marginBottom: 25,
    },
  });
};
export default createStyles;
