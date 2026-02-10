import {Platform, StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  generateboxBottomShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  testimonilaCard: {
    width: 233,
    height: 302,
    borderRadius: 7,
    backgroundColor: 'white',
    borderColor: Colors.GRAY_LINE,
    borderWidth: Platform.OS == 'android' ? 0.7 : 0,
    marginVertical: 10,
    marginRight: 10,
  },
  testimonilaContantContainer: {
    height: 174,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 18,
  },
  testimonilaText: {fontSize: 17, fontWeight: 'normal', color: '#253858'},

  profileLogo: {width: 65, height: 65, borderRadius: 100, margin: 5},
  profileName: {fontSize: 16, fontWeight: '500', color: '#253858'},
  ...generateBoxTopShadowStyle(
    2, // xOffset
    2, // yOffset
    'rgba(0, 0, 0, 0.26)', // shadowColorIos
    0.5, // shadowOpacity
    4, // shadowRadius
    4, // elevation (for Android)
    'rgba(0, 0, 0, 0.26)', // shadowColorAndroid
  ),
  // RecentCardContainerStyle
});
}
export default createStyles;