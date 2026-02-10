import {Platform, StyleSheet} from 'react-native';
import {margin, padding} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    buttonContainer: {
      width: '95%',
      maxHeight: 57,
      height: '80%',
      borderRadius: 8,
      ...margin('2.5%'),
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.BLUE_D1,
    },
    disabledButtonContainer: {
      width: '95%',
      maxHeight: 57,
      height: '80%',
      borderRadius: 8,
      ...margin('2.5%'),
      borderRadius: 8,
      opacity: 0.4,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.BLUE_D1,
    },
    titleStyle: {
      textAlign: 'center',
      fontSize: 16,
      color: 'white',
    },
    buttonContainer1: {
      width: '95%',
      borderRadius: 5,
      ...margin('2.5%'),
      ...padding('5%'),
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.BLUE_D1,
    },
    disabledButtonContainer1: {
      width: '95%',
      borderRadius: 8,
      ...margin('2.5%'),
      ...padding('5%'),
      borderRadius: 5,
      opacity: 0.4,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.BLUE_D1,
    },
    titleStyle1: {
      textAlign: 'center',
      fontSize: 16,
      color: 'white',
    },

    AppleButton: {
      backgroundColor: Colors.BLACK, // Black background
      width: '95%',
      borderRadius: 8,
      ...margin('2.5%'),
      ...padding('5%', '2.5%'),
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    AppleInnerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    AppleAppleLogo: {
      width: 25, // Set to match the size in the image
      height: 25,
      marginRight: 8, // Space between logo and text
    },
    AppleText: {
      color: Colors.WHITE, // White text
      fontSize: 18,
      fontWeight: '600',
      letterSpacing: 0.5,
      marginTop: 3,
    },
  });
};
export default createStyles;
