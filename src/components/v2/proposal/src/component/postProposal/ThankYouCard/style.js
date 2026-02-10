import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      // paddingHorizontal: 16,
    },
    card: {
      // paddingTop: 15,
      // paddingHorizontal: 14,
      borderRadius: 8,
      backgroundColor: Colors.WHITE,
      width: '100%',
    },
    cardTop: {
      padding: 18,
      borderRadius: 8,
      backgroundColor: Colors.BG_LIGHT,
      width: '100%'
    },
    cardTopInner: {
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      marginBottom: 10,
    },
    icon: {
      width: 24,
      height: 24,
      resizeMode: 'contain',
    },
    title: {
      paddingLeft: 13,
      fontSize: 16,
      fontWeight: '600',
      color: Colors.TEXT_PRIMARY,
    },
    subTitle: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.TEXT_PRIMARY,
      textAlign: 'center',
    },
    checkIconColor: Colors.BLUE1,
  });
}
export default createStyles;
