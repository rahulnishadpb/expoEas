import {StyleSheet} from 'react-native';
import getColors from '../../../../../utilities/Color';
import {padding} from '../../../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    heading: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 5,
      color: Colors.V2_Text,
    },

    card: {
      backgroundColor: Colors.WHITE,
      padding: 15,
      borderRadius: 12,
      borderWidth: 0.5,
      borderColor: Colors.LIGHT_GRAY,
      marginVertical: 5,
      alignItems: 'center',
      ...Platform.select({
        ios: {
          shadowColor: Colors.DARK_GRAY,
          shadowOffset: {width: 0, height: 4},
          shadowOpacity: 0.25,
          shadowRadius: 5,
        },
        android: {
          elevation: 5,
        },
      }),
    },
    selectedCard: {
      backgroundColor: Colors.BLUE1,
    },
    cardText: {
      fontSize: 16,
      color: Colors.V2_Text,
    },
    selectedText: {
      color: Colors.WHITE,
      fontWeight: 'bold',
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
      color: Colors.V2_Text,
      fontSize: 13,
      fontWeight: '400',
      ...padding(5),
    },
  });
};
export default createStyles;
