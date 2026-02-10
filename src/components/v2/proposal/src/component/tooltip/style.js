import {StyleSheet} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    iconWrap: {
      // padding: 8,
    },
    icon: {
      fontSize: 18,
    },
    overlay: {
      flex: 1,
    },
    tooltip: {
      position: 'absolute',
      backgroundColor: Colors.BLUE1,
      padding: 10,
      borderRadius: 6,
      maxWidth: 200,
      zIndex: 1000,
    },
    tooltipText: {
      color: Colors.WHITE,
      fontSize: 12,
    },
    image: {
      width: 150,
      height: 100,
      resizeMode: 'contain',
    },
    iconColor: Colors.GRAY_DARK,
  });
}
export default createStyles;
