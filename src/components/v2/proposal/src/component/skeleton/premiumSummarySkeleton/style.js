import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      backgroundColor: Colors.WHITE,
      borderRadius: 8,
      padding: 12,
      shadowColor: Colors.BLACK,
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
      marginBottom: 10,
    },
    rowGap10: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginVertical: 7,
    },
    rowGap40: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 15,
      marginVertical: 7,
    },
    fullWidth: {
      flex: 1,
    },
    height10Full: {
      height: 10,
      borderRadius: 8,
      marginVertical: 4,
      width: '100%',
    },
    height10Half: {
      height: 10,
      borderRadius: 8,
      marginVertical: 4,
      width: '48%',
    },
    height20Full: {
      height: 20,
      borderRadius: 8,
      marginVertical: 4,
      width: '100%',
    },
    imagePlaceholder: {
      height: 80,
      width: 80,
      borderRadius: 8,
      marginRight: 10,
    },
    shineBase: {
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
