import {StyleSheet} from 'react-native';

import getColors from '../../../../../utilities/Color';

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
      marginBottom: 15,
    },

    card: {
      backgroundColor: 'white',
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
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#f0f0f0',
      borderRadius: 10,
      paddingHorizontal: 12,
      paddingVertical: 8,
      marginBottom: 10,
      width: '85%',
    },
    listContainer: {
      width: '100%',
      maxHeight: 300, // Prevent overflow
      overflow: 'hidden', // Keeps the content inside the container
    },

    icon: {
      marginRight: 8,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: '#333',
    },
    clearIcon: {
      marginLeft: 8,
    },
  });
};
export default createStyles;
