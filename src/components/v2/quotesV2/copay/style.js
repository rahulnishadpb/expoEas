import { StyleSheet } from 'react-native';
import { margin, padding } from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    insurerCardCompare1: {
      backgroundColor: Colors.WHITE,
      borderWidth: 1,
      borderRadius: 7,
      ...padding('2%'),
      ...margin('2.5%', '2.5%', '0%', '2.5%'),
      borderColor: Colors.BORDER1,
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    insurerCardCompare: {
      backgroundColor: Colors.WHITE,
      borderWidth: 1,
      borderRadius: 7,
      ...padding('2%'),
      ...margin('2.5%', '2.5%', '0%', '2.5%'),
      borderColor: Colors.BORDER1,
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    backdrop: {
      width: '100%',
      backgroundColor: Colors.BACKDROP_DARK,
      opacity: 0.9,
    },
    premiumButton: {
      width: '100%',
      borderRadius: 5,
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      ...padding('5%', '2.5%'),
    },

    premiumValueText: {
      color: 'white',
      textAlign: 'center',
      fontSize: 12,
      fontWeight: 'bold',
    },
    text1: {
      fontSize: 12,
      color: Colors.V2_Text,
      fontweight: '500',
    },
    headerContainer: {
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
      ...padding('5%', '2.5%'),
      backgroundColor: Colors.WHITE,
      borderBottomRightRadius: 10,
      borderBottomLeftRadius: 10,
    },
  });
}
export default createStyles;