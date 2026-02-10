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
  viewPolicyContainer: {
    flexDirection: 'row',
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: Colors.BG_SHADE,
    ...margin('2.5%'),
    ...padding('1.5%'),
  },
  viewPolicySection: {
    flexDirection: 'row',
    alignItems: 'center',
    width:'80%',
    ...margin('2.5%'),
    ...padding('1.5%')
  },
  viewPolicyText: {
    color: Colors.BLUE_D1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
  },
  chevronImg:{
    height:10,
    width:10
  },
  ...generateboxBottomShadowStyle(0, 0, Colors.TALK_SHADOW, 0.35, 3, 5, Colors.TALK_SHADOW),
  ...generateBoxTopShadowStyle(0, 0, Colors.TALK_SHADOW, 0.35, 3, 5, Colors.TALK_SHADOW),
});
}
export default createStyles;