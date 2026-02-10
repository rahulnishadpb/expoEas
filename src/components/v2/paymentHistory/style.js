import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  flexContainer: {
    backgroundColor: Colors.WHITE,
    flex: 1,
  },
  titleText: {
    textAlign: 'left',
    ...margin(0, 0, 0, '8.5%'),
    ...padding('0.5%'),
    fontSize: 16,
    fontWeight: '500',
    color: Colors.TITLE_TEXT,
  },
  loadMoreText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.BLUE1,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  loadMoreSection: {
    justifyContent: 'center',
    borderStyle: 'dashed',
    borderColor: Colors.LIGHT_BLUE_BORDER,
    borderWidth: 1,
  },
  loadMoreSection1: {
    position: 'absolute',
    top: -8,
    zIndex: 1,
    backgroundColor: 'white',
    alignSelf: 'center',
  },
  bottomSection1: {
    ...margin('8%', '3.5%', '8%', '3.5%'),
  },
  nodataSection: {
    alignItems: 'center',
    marginTop: '22%',
  },
  nodataText: {
    fontSize: 18,
    marginBottom: '10%',
    color: Colors.TITLE_TEXT,
    fontWeight: '500',
  },
  img: {
    height: 290,
    width: '70%',
  },
  filterSection: {
    ...margin('2.5%', 0),
  },
  ...generateboxBottomShadowStyle(-2, 4, '#a9c8ff', 0.7, 5, 5, '#a9c8ff'),
  ...generateBoxTopShadowStyle(2, -4, '#a9c8ff', 0.7, 5, 5, '#a9c8ff'),
});
}
export default createStyles;