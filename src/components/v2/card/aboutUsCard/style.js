import getColors from '../../../../utilities/Color';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  aboutUsCard: {
    ...padding('5%', '1%'),
    ...margin('1.7%', 0),
    width: '100%',
    backgroundColor: Colors.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderColor: Colors.GRAY_LINE,
    borderWidth: Platform.OS == 'ios' ? 0 : 0.7,
  },
  aboutUsCardImg: {
    height: 60,
    width: 60,
    marginHorizontal: 10,
    marginVertical: 5,
  },
  aboutUsCardText1: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.V2_Text,
    textAlign: 'center',
  },
  aboutUsCardText2: {
    fontSize: 14,
    fontWeight: '400',
    color: '#808c9e',
    textAlign: 'center',
  },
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
};
export default createStyles;