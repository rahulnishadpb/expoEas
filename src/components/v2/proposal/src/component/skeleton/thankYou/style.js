import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      padding: 16,
    },
    cardHealth: {
      borderRadius: 10,
      backgroundColor: Colors.WHITE,
      elevation: 3,
      shadowColor: Colors.BLACK,
      shadowOpacity: 0.1,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 2 },
    },
    cardTop: {
      backgroundColor: Colors.BG_LIGHT,
      minHeight: 90,
      padding: 16,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
      justifyContent: 'center',
    },
    cardInner: {
      marginBottom: 12,
    },
    subtitle: {
      marginTop: 8,
    },
    shimmerContainer: {
      backgroundColor: Colors.GRAY_LIGHT,
      overflow: 'hidden',
      borderRadius: 10,
    },
    textShimmerLarge: {
      width: '80%',
      height: 15,
      borderRadius: 10,
    },
    textShimmerSmall: {
      width: '50%',
      height: 15,
      borderRadius: 10,
    },
    shimmerColors: ['transparent', 'rgba(255,255,255,0.6)', 'transparent'],
  });
}
export default createStyles;
