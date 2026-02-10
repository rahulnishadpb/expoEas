import {StyleSheet, Dimensions} from 'react-native';

import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const {height, width} = Dimensions.get('screen');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  noQuotesContainer: {
    marginTop:90,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 7,
  },
  noQuotesText: {
    fontSize: 22,
    color:Colors.V2_Text,
    textAlign: 'center',
    fontWeight: '500',
    ...margin('4%', '0%', '2.5%', '0%'),
    ...padding('0.5%'),
  },
  noQuotesText1: {
    fontSize: 14,
    textAlign: 'center',
    color: Colors.GRAY_TEXT,
  },
  ...generateboxBottomShadowStyle(-2, 4, Colors.TALK_SHADOW, 0.7, 5, 5, Colors.TALK_SHADOW),
  ...generateBoxTopShadowStyle(2, -4, Colors.TALK_SHADOW, 0.7, 5, 5, Colors.TALK_SHADOW),
});
}
export default createStyles;