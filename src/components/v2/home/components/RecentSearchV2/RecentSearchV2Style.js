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
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      ...margin('2%', '4%', '2%', '4%'),
    },
    headerText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: Colors.V2_Text,
    },
    seeAllText: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.BLUE_D1,
    },
    listContainer: {
      ...padding('2%', '2%', '2%', '4%'),
    },
    cardWrapper: {
      marginRight: 12,
    },
    emptyContainer: {
      ...margin('2%', '4%'),
    },
    emptyText: {
      fontSize: 16,
      color: Colors.V2_Text,
      textAlign: 'center',
    },
  });
};
export default createStyles;

