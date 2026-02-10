import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    cardWrapper: {
      position: 'relative',
      marginHorizontal: 20,
      marginVertical: 6,
      marginTop: 20,
    },
    cardContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 12,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
      zIndex: 2,
      borderWidth: 1,
      borderColor: Colors.CARD_BORDER || '#E0E0E0',
      position: 'relative',
    },
    categoryTag: {
      position: 'absolute',
      alignSelf: 'flex-start',
      top: -20,
      left: 3,
      borderTopLeftRadius: 4,
      borderTopRightRadius: 4,
    },
    categoryTagText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.V2_Text,
      padding: 3,
    },
    mainText: {
      fontSize: 14,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      marginBottom: 4,
      marginTop: 8,
      paddingRight: 30,
    },
    subtitleText: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.V2_Text,
      opacity: 0.7,
      marginBottom: 4,
    },
    dateText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.V2_Text,
      opacity: 0.6,
      marginTop: 4,
    },
    chevronContainer: {
      position: 'absolute',
      right: 16,
      top: 16,
      justifyContent: 'center',
      alignItems: 'center',
    },
    chevronIcon: {
      width: 20,
      height: 20,
    },
  });
};

export default createStyles;

