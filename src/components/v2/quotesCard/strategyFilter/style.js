import {Dimensions, StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const {width, height} = Dimensions.get('window');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  fundContainer1: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 7,
    // backgroundColor: Colors.SEAGREEN1,
    backgroundColor:Colors.GREY_BORDER,
    width: '17%',
    padding: 12,
    margin: 15,
  },
  fundText: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 12,
    color: 'black',
  },
  perText: {
    color: Colors.GREEN_TICK,
    marginTop: 6,
    textAlign: 'center',
  },
  gradientBackground: {
    flex: 1,
    borderRadius: 10,
    justifyContent:'center',
    alignItems:'center',
    ...padding(width * 0.02),
    ...margin(width * 0.03, width * 0.02, width * 0.02, width * 0.03),
  },
  displayNameText:{
    textAlign: 'center', 
    fontWeight: 'bold',
    color:'black',
    marginTop:10,
    fontSize:14,
  },
  ...generateboxBottomShadowStyle(-2, 4, Colors.TALK_SHADOW, 0.7, 5, 5, Colors.TALK_SHADOW),
  ...generateBoxTopShadowStyle(2, -4, Colors.TALK_SHADOW, 0.7, 5, 5, Colors.TALK_SHADOW),
});
}
export default createStyles;