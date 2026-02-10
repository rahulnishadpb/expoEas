import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container:{
      backgroundColor:Colors.WHITE
    },
  insurerCardCompare: {
    ...padding('2%'),
    ...margin('2.5%', '2.5%', '0%', '2.5%'),
    flexDirection: 'row',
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
    color:'white',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
  },
  text1: {
    fontSize: 15,
    color: Colors.V2_Text,
    fontweight: '500',
  },
  text2: {
    fontSize: 15,
    color: Colors.BLUE_D1,
    fontweight: '500',
  },
  headerContainer: {
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    ...padding('5%', '2.5%'),
    backgroundColor: Colors.BLUE23,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
  },
  selectText:{
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.V2_Text,
  },
});
}
export default createStyles;