import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  bottomPremiumButton: {
    backgroundColor: Colors.DARK_ORANGEBUTTON,
    ...padding(12),
    ...margin('1.5%', '1.5%', '1.5%', '1.5%'),
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '98%',
    bottom: 0,
  },
  bottomPremiumButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  ...generateboxBottomShadowStyle(0, 0, Colors.TALK_SHADOW, 0.35, 3, 5, Colors.TALK_SHADOW),
  ...generateBoxTopShadowStyle(0, 0, Colors.TALK_SHADOW, 0.35, 3, 5, Colors.TALK_SHADOW),
});
}
export default createStyles;