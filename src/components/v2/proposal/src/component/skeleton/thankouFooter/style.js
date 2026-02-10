import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingVertical: 14,
    },
    rippleBase: {
      height: 15,
      borderRadius: 10,
      backgroundColor: Colors.GRAY_LIGHT,
      overflow: 'hidden',
    },
    shimmerOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: 40,
      height: '100%',
      backgroundColor: 'rgba(255,255,255,0.5)',
    },
  });
}
export default createStyles;
