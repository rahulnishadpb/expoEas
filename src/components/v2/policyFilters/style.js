import {Platform, StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  tabsContainer: {
   ...padding('0.5%'),
    ...margin('1.5%'),
    justifyContent: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
  },
  filterContainer: {
    borderWidth: 0.5,
    borderRadius: 20,
    marginHorizontal: 3,
    marginBottom: 4,
    borderColor: Colors.BLUE_THEME,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filter1Container: {
    borderWidth: 0.5,
    borderRadius: 20,
    marginHorizontal: 3,
    marginBottom: 4,
    backgroundColor: Colors.BLUE_THEME,
    borderColor: Colors.BLUE_THEME,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterText: {
    color: Colors.BLUE_THEME,
    fontSize: 13,
    fontWeight: '400',
    ...padding(5),
  },
  filter1Text: {
    color: 'white',
    fontSize: 13,
    fontWeight: '400',
    ...padding(5),
  },
  ...(Platform.OS == 'ios' &&
    generateBoxTopShadowStyle(2, -2, '#a9c8ff', 0.8, 5, 5, '#a9c8ff')),
});
}
export default createStyles;
