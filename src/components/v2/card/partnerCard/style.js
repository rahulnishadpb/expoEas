
import {generateBoxTopShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const {StyleSheet, Platform} = require('react-native');

const Colors = getColors();

export default StyleSheet.create({
  partnerCard: {
    width: '48%',
    height: 90,
    backgroundColor: 'white',
    borderRadius: 7,
    borderColor: Colors.GRAY_LINE,
    borderWidth: Platform.OS == 'android' ? 0.7 : 0,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: '2.5%',
  },
  partnerCardImg: {width: 137, height: 40},
  ...generateBoxTopShadowStyle(
    2, // xOffset
    2, // yOffset
    'rgba(0, 0, 0, 0.26)', // shadowColorIos
    0.5, // shadowOpacity
    4, // shadowRadius
    4, // elevation (for Android)
    'rgba(0, 0, 0, 0.26)', // shadowColorAndroid
  ),
});
