import { StyleSheet } from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    switchContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      top: -10,
    },
    switchTouchable: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    switchTrack: {
      width: 40,
      height: 24,
      borderRadius: 12,
      padding: 2,
      justifyContent: 'center',
    },
    switchThumb: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: '#fff',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
    },
    switchLabel: {
      marginLeft: 12,
      fontSize: 16,
    },
    errorText: {
      fontSize: 11,
      color: Colors.RED,
    },
  });
};

export default createStyles;
