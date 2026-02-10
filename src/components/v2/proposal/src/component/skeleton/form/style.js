import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      height: '100%',
      padding: 20,
    },
    heading: {
      marginBottom: 30,
    },
    headingLine: {
      height: 20,
      width: '100%',
      backgroundColor: Colors.GRAY_LIGHT,
      borderRadius: 8,
      overflow: 'hidden',
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    item: {
      height: 40,
      width: '48%',
      backgroundColor: Colors.GRAY_LIGHT,
      borderRadius: 8,
      marginBottom: 20,
      overflow: 'hidden',
    },
    shimmerColors: ['transparent', 'rgba(255,255,255,0.5)', 'transparent'],
  });
}
export default createStyles;
