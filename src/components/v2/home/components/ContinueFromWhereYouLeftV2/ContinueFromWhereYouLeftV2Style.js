import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../../../utilities/Style';
import getColors from '../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      paddingVertical: 16,
      marginTop: 16,
      marginBottom: 16,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 16,
      paddingHorizontal: 16,
    },
    headerText: {
      fontSize: 16,
      fontWeight: '700',
      color: Colors.V2_Text,
      flex: 1,
    },
    paginationText: {
      fontSize: 22,
      fontWeight: 'bold',
      color: '#F0857D4D',
      ...margin('0%', '2%', 0, 0),
    },
    listContainer: {
      marginHorizontal: 16,
    },
    cardWrapper: {
      ...margin('0%', '2%', 0, 0),
    },
    cardWrapperLast: {
      ...margin('0%', 0, 0, 0),
    },
    loaderContainer: {
      ...padding('0%', '2%'),
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 200,
      height: 200,
    },
  });
};

export default createStyles;
