import getColors from '../../../utilities/Color';
import {margin} from '../../../utilities/Style';

const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    halfmodalCloseSection: {...margin(0, 0, '2%', 0), flexDirection: 'row', alignItems: 'flex-start'},
    halfmodalCloseSectionTextRecentSearchSection: {
      width: '45%',
      ...margin(4, '0%', 0, '2.5%'),
    },
    halfmodalCloseSectionText: {
      fontSize: 17,
      fontWeight: '500',
      color: Colors.BLACK,
    },
    halfmodalCloseSectionTextSeeAllSection: {
      width: '38%',
      height: 25,
      ...margin(4, '5%', 0, '18%'),
    },
    halfmodalCloseSectionTextSeeAll: {
      color: Colors.BLUE_D1,
      fontSize: 14,
      fontWeight: '400',
      width: '100%',
    },
    blueUnderLine: {
      height: 2,
      width: '75%',
      backgroundColor: Colors.BLUE_D1,
    },
  });
};
export default createStyles;
