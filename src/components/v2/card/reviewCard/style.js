import {StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';
import { padding } from '../../../../utilities/Style';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    cardMainContainer: {
      backgroundColor: Colors.WHITE,
      marginTop: 20,
      ...padding(16, 12, 16, 12),
      width: 220,
      borderWidth:1,
      borderColor: Colors.REVIEW_BORDER,
      alignItems: 'center',
      gap: 15,
      borderRadius: 7,
      minHeight: 206,
      shadowColor: '#000',
      shadowOffset: { width: 2, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 4,
    },
    descText: {
      width: '100%',
    },
    reviewText: {
      fontSize: 13,
      fontWeight: '400',
      textAlign: 'center',
      color: Colors.BLACK,
    },
    reviewProfile: {
      height: 46,
      width: 46,
    }
  });
}
export default createStyles;
