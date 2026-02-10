import { StyleSheet } from 'react-native';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    borderSection: {
      borderRightColor: Colors.BLUE_D1,
      borderRightWidth: 2,
      borderRadius: 5,
      width: '35%',
    },
    mainContainer: {
      flexDirection: 'row',
      marginVertical: '2.5%',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '95%',
      marginHorizontal: '2.5%',
    },
    gradient: {
      height: 2,
      left: 0,
      width: '100%',
    },
    gradient2: {
      padding: '5%',
      width: '100%',
      justifyContent: 'center',
    },
    countDown: {
      fontSize: 11,
      color: 'black',
      fontWeight: '700',
    },
    countDown1: {
      fontSize: 9,
      color: 'black',
      marginBottom: 2,
    },
    countDown2: {
      fontSize: 14,
      color: 'black',
      fontWeight: '500',
    },
  });
}
export default createStyles;