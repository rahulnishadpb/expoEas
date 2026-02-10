import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: Colors.ORANGE,
      borderRadius: 5,
      backgroundColor: Colors.ERROR_LIGHT,
      padding: 12,
      marginBottom: 20,
      width: Dimensions.get('window').width - 32,
      alignSelf: 'center',
    },
    timerContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    label: {
      flexDirection: 'row',
      fontSize: 16,
      fontWeight: '600',
    },
    badge: {
      backgroundColor: Colors.ORANGE,
      color: Colors.WHITE,
      paddingHorizontal: 8,
      paddingVertical: 4,
      fontSize: 12,
      borderRadius: 3,
      overflow: 'hidden',
    },
    title: {
      fontSize: 12,
      marginLeft: 10,
      fontWeight: '600',
      color: Colors.TEXT_PRIMARY,
    },
    timerEnd: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    timerCount: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    timeBox: {
      backgroundColor: Colors.ERROR_LIGHT,
      width: 32,
      height: 22,
      textAlign: 'center',
      textAlignVertical: 'center',
      borderRadius: 3,
      fontSize: 16,
      fontWeight: '600',
      color: Colors.TEXT_PRIMARY,
    },
  });
}
export default createStyles;
