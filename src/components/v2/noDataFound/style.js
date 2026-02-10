import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../utilities/Color';
import { padding,margin ,generateBoxTopShadowStyle,generateboxBottomShadowStyle} from '../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  noQuotesContainer: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    ...padding('4.5%'),
  },
  noQuotesText: {
    fontSize: 18,
    color:Colors.V2_Text,
    textAlign: 'center',
    ...margin('8%', '0%', '2.5%', '0%'),
    ...padding('0.5%'),
  },
  noQuotesText1: {
    fontSize: 14,
    textAlign: 'center',
    color: Colors.GRAY_TEXT,
  },
  noDataImage: {
    height: 167,
    width: 272,
  },
  ...generateboxBottomShadowStyle(-2, 4, Colors.TALK_SHADOW, 0.7, 5, 5, Colors.TALK_SHADOW),
  ...generateBoxTopShadowStyle(2, -4, Colors.TALK_SHADOW, 0.7, 5, 5, Colors.TALK_SHADOW),
});
}
export default createStyles;