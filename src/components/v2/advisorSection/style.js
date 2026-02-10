import {Platform, StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  titleSection: {
    ...padding('0.5%'),
    ...margin('1.5%', '1.5%', '1.5%', '2.5%'),
  },
  titleSection1: {
    ...padding('0.5%'),
    ...margin('0.5%', '1.5%', '1.5%', '2.5%'),
  },
  topSection: {
    flex: 1,
    ...margin('2.5%', '0%', '0%', '0%'),
  },
  titleText: {
    color: Colors.BLUE5,
    fontSize: 24,
    fontWeight: 'bold',
  },
  titleText1: {
    color: Colors.GRAY25,
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 22,
  },
  noDataSection: {
    alignItems: 'center',
    marginTop: '15%',
  },
  nodataText: {
    fontSize: 18,
    color: Colors.TITLE_TEXT,
    fontWeight: '500',
  },
  img: {
    height: 290,
    width: '70%',
  },
  ...(Platform.OS == 'ios' &&
    generateBoxTopShadowStyle(2, -2, '#a9c8ff', 0.8, 5, 5, '#a9c8ff')),
});
}
export default createStyles;