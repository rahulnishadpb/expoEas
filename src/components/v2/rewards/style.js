import {margin, padding} from '../../../utilities/Style';

import getColors from '../../../utilities/Color';

const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: Colors.WHITE,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 16,
      textAlign: 'left',
    },
    card: {
      backgroundColor: Colors.WHITE,
      borderRadius: 8,
      borderWidth: 0.7,
      borderColor: Colors.LIGHT_GRAY,
      padding: 16,
      marginBottom: 16,
      shadowColor: Colors.BLACK,
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    key: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 8,
      color: Colors.V2_Text,
    },
    value: {
      fontSize: 16,
      marginBottom: 8,
      color: Colors.GRAY_TEXT,
    },
    copyButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      width: '50%',
      marginHorizontal: '25%',
      backgroundColor: Colors.BLUE10,
      padding: 8,
      borderRadius: 4,
    },
    copyText: {
      fontSize: 15,
      fontWeight: '500',
      color: Colors.WHITE,
    },
    noDataCard: {
      backgroundColor: Colors.WHITE,
      borderRadius: 8,
      borderWidth: 0.7,
      borderColor: Colors.LIGHT_GRAY,
      padding: 20,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: Colors.BLACK,
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      marginTop: '40%',
    },
    nodataText: {
      fontSize: 18,
      color: Colors.V2_Text,
      marginTop: 10,
      fontWeight: '600',
    },
    img: {
      height: 270,
      width: 270,
    },
  });
};
export default createStyles;
