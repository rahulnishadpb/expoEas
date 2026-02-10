import getColors from '../../../utilities/Color';
import {margin, padding} from '../../../utilities/Style';
const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  aboutUsMainContainer: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    paddingHorizontal: '2.5%',
  },
  aboutUsText: {
    color: Colors.V2_Text,
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },
  whyToBuyText: {
    fontSize: 27,
    fontWeight: '500',
    color: '#008066',
  },
  whyToBuyText2: {
    color: Colors.V2_Text,
    fontSize: 18,
    fontWeight: 'normal',
    height: 27,
    marginTop: 8,
    marginStart: 4
  },
  aboutUsCard: {
    ...padding('5%'),
    ...margin('2.5%', 0),
    width: '45%',
    backgroundColor: '#ebf3ff',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  aboutUsCardImg: {
    height: 60,
    width: 60,
    margin: 10,
  },
  aboutUsCardText1: {fontSize: 15, fontWeight: '600', color: Colors.V2_Text},
  aboutUsCardText2: {
    fontSize: 14,
    fontWeight: '400',
    color: '#808c9e',
    textAlign: 'center',
  },
  text11:{
    fontSize: 18,
     fontWeight: 'normal',
      color: Colors.V2_Text
  },
  text12:{
    fontSize: 25,
     fontWeight: '500',
     color:Colors.V2_Text
  }
});
};
export default createStyles;