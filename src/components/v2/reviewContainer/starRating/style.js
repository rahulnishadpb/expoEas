import {StyleSheet} from 'react-native';

import getColors from '../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors()
  return StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 1
    },
    iconHalf: {
      marginTop:2
    }
});
}
export default createStyles;
