import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    row: {
      marginTop: 22,
      marginBottom: 10,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    box: {
      width: 48,
      height: 48,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: Colors.LOGIN_V2_INPUT_BORDER || Colors.GRAY_OTP || '#CBD5E0',
      backgroundColor: Colors.WHITE,
      alignItems: 'center',
      justifyContent: 'center',
    },
    boxActive: {
      borderColor: Colors.BLUE1,
      borderWidth: 2,
      shadowColor: Colors.BLUE1,
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 1,
    },
    boxError: {
      borderColor: Colors.LOGIN_V2_ERROR || Colors.RED,
    },
    boxSuccess: {
      borderColor: Colors.GREEN,
    },
    dash: {
      marginHorizontal: 10,
      color: Colors.TEXT_GRAY || '#98A8BD',
      fontSize: 22,
      fontWeight: '600',
    },
    digit: {
      color: Colors.LOGIN_V2_TEXT_PRIMARY || Colors.V2_Text || '#0B1F33',
      fontSize: 24,
      fontWeight: '600',
    },
    digitError: {
      color: Colors.LOGIN_V2_ERROR || Colors.RED,
    },
    digitSuccess: {
      color: Colors.GREEN,
    },
    input: {
      width: '100%',
      height: '100%',
      textAlign: 'center',
      textAlignVertical: 'center',
      fontSize: 24,
      fontWeight: '600',
      color: Colors.LOGIN_V2_TEXT_PRIMARY || Colors.V2_Text || '#0B1F33',
      padding: 0,
      margin: 0,
    },
    cursorColor: Colors.BLUE1,
    error: {
      marginTop: 12,
      textAlign: 'center',
      color: Colors.LOGIN_V2_ERROR || Colors.RED,
      fontSize: 12,
    },
  });
};

export default createStyles;
