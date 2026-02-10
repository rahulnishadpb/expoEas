import {StyleSheet} from 'react-native';
import {
  generateboxBottomShadowStyle,
  margin,
  generateBoxTopShadowStyle,
} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    OtpMainContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 20,
      width: '100%',
      flexWrap: 'wrap',
      ...margin('3.5%', 0),
    },
    OtpTextBox: {
      width: 50,
      height: 50,
      borderRadius: 11,
      borderWidth: 2,
      borderColor: Colors.BLUE_D1,
      textAlign: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: 32,
      color: Colors.BLUE_D1,
      backgroundColor: Colors.WHITE,
      ...margin(5, 0),
    },
    OtpTextBoxUnFocused: {
      borderColor: Colors.GRAY_LINE,
    },

    OtpTextBoxSuccess: {
      borderColor: Colors.GREEN,
      color: Colors.GREEN,
    },
    OtpTextBoxError: {
      borderColor: Colors.RED,
      color: Colors.RED,
    },
    OtpText: {
      fontSize: 32,
      textAlign: 'center',
      color: Colors.BLUE1,
    },
    OtpTextError: {
      color: Colors.RED,
    },
    OtpTextSuccess: {
      color: Colors.GREEN,
    },
    msgContainer: {
      ...margin(55, 1, 1, 1),
    },
    msgTextError: {
      color: Colors.RED,
      textAlign: 'center',
      fontSize: 13,
    },
    msgTextSuccess: {
      color: Colors.GREEN,
      textAlign: 'center',
      fontSize: 13,
    },
    OtpTextBoxDisabled: {
      opacity: 0.5, // Dim previous boxes
    },
    OtpTextBoxFocused: {
      borderColor: Colors.BLUE_D1,
      backgroundColor: Colors.WHITE,
      width: 60,
      height: 60,
      borderWidth: 3,
    },
    OtpTextInput: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      color: 'transparent',
      backgroundColor: 'transparent',
      fontSize: 1,
      zIndex: 1,
    },

    ...generateboxBottomShadowStyle(
      0,
      0,
      Colors.BLUE1,
      0.3,
      5,
      0,
      Colors.BLUE1,
    ),
    ...generateBoxTopShadowStyle(2, -2, Colors.BLUE1, 0.1, 5, 0, Colors.BLUE1),
  });
};

export default createStyles;
