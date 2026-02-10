import getColors from '../../../../../utilities/Color';
import {margin, padding} from '../../../../../utilities/Style';
const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      width: '100%',
      ...margin('2%', 0),
    },
    sectionHeading: {
      ...margin('2%', '4%', '2%', '4%'),
    },
    sectionHeadingText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: Colors.V2_Text,
    },
    listContainer: {
      ...padding('2%', '2%'),
    },
    cardContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
export default createStyles;

