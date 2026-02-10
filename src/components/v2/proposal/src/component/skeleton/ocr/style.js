import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      paddingHorizontal: 13,
      paddingVertical: 11,
      borderBottomWidth: 1,
      borderBottomColor: Colors.BORDER_LIGHT,
    },
    card: {
      marginBottom: 16,
      flexDirection: 'column',
      gap: 8,
    },
    placeholder: {
      backgroundColor: Colors.GRAY_LIGHT,
      overflow: 'hidden',
      height: 14,
      borderRadius: 4,
      marginBottom: 6,
      width: '95%',
    },
    shimmerLine: {
      height: '100%',
      width: 100,
      backgroundColor: 'rgba(255,255,255,0.3)',
    },
  });
}
export default createStyles;
