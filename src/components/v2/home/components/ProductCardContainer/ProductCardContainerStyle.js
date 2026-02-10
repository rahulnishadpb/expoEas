import {padding} from '../../../../../utilities/Style';
const {StyleSheet} = require('react-native');

const createStyles = () => {
  return StyleSheet.create({
    container: {
      margin: 8,
      flex: 1,
    },
    listContainer: {
      ...padding('2%', '2%'),
    },
    cardContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
      marginRight: 0,
    },
  });
};

export default createStyles;

