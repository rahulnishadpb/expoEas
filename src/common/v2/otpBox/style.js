import {Platform, StyleSheet} from 'react-native';
import {
  generateboxBottomShadowStyle,
  margin,
  padding,
  generateBoxTopShadowStyle,
} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    OtpMainContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '90%',
      ...margin('3.5%', 0),
    },
    OtpTextBox: {
      width: Platform.OS === 'ios' ? 50 : 60,
      height: Platform.OS === 'ios' ? 50 : 60,
      borderRadius: 11,
      color: Colors.BLUE_D1,
      borderWidth: 2,
      borderColor: Colors.BLUE_D1,
      textAlign: 'center',
      fontSize: 32,
      ...margin(5, 0),
    },
    OtpTextBoxUnFocused: {
      width: Platform.OS === 'ios' ? 50 : 60,
      height: Platform.OS === 'ios' ? 50 : 60,
      borderRadius: 11,
      color: Colors.BLUE_D1,
      borderWidth: 2,
      borderColor: Colors.GRAY_LINE,
      textAlign: 'center',
      fontSize: 32,
      ...margin(5, 0),
    },
    OtpTextBoxFocused: {
      width: Platform.OS === 'ios' ? 60 : 70,
      height: Platform.OS === 'ios' ? 60 : 70,
      borderRadius: 11,
      color: Colors.BLUE1,
      backgroundColor: Colors.WHITE,
      borderWidth: 2,
      borderColor: Colors.BLUE_D1,
      textAlign: 'center',
      fontSize: 32,
    },
    OtpTextBoxSucess: {
      width: Platform.OS === 'ios' ? 50 : 60,
      height: Platform.OS === 'ios' ? 50 : 60,
      borderRadius: 11,
      color: Colors.GREEN,
      borderWidth: 2,
      borderColor: Colors.GREEN,
      textAlign: 'center',
      fontSize: 32,
      ...margin(5, 0),
    },
    OtpTextBoxError: {
      width: Platform.OS === 'ios' ? 50 : 60,
      height: Platform.OS === 'ios' ? 50 : 60,
      borderRadius: 11,
      color: Colors.RED,
      borderWidth: 2,
      borderColor: Colors.RED,
      textAlign: 'center',
      fontSize: 32,
      ...margin(5, 0),
    },
    msgContainer: {
      ...margin(Platform.OS === 'ios' ? 65 : 55, 1, 1, 1),
    },
    masgTextError: {
      color: Colors.RED,
      textAlign: 'center',
      width: '100%',
      ...margin(0, 0, 1, 1),
      fontSize: 13,
    },
    masgTextSuccess: {
      color: Colors.GREEN,
      width: '100%',
      ...margin(11, 0, 1, 1),
      fontSize: 13,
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
