import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      marginTop: 0,
    },
    inputWrapper: {
      borderWidth: .8,
      borderColor: Colors.Border_Gray,
      borderRadius: 6,
      position: 'relative',
      height: 55,
      justifyContent: 'center',
      paddingLeft: 10,
      paddingRight: 100, // leave space for right label
      backgroundColor: Colors.WHITE,
    },
    input: {
      fontSize: 14,
      paddingLeft: 8,
      color: Colors.BLACK,
      height: '100%',
    },
    inputValid: {
      color: Colors.BLACK,
    },
    rightAddon: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      width: 90,
      backgroundColor: Colors.LIGHT_BLUE,
      borderLeftWidth: .8,
      borderLeftColor: Colors.Border_Gray,
      justifyContent: 'center',
      alignItems: 'center',
      borderTopRightRadius: 6,
      borderBottomRightRadius: 6,
    },
    heightText: {
      fontSize: 14,
      color: Colors.BLACK,
    },
    errorBorder: {
      borderColor: Colors.RED,
    },
    errorText: {
      color: Colors.RED,
      marginTop: 4,
    },
    optional: {
      fontSize: 12,
      color: Colors.GRAY_TEXT,
    },
    labelText: {
      fontSize: 13,
      fontWeight: '400',
// color: Colors.GRAY_TEXT,
fontSize: 14,
    },
    oldValueText: {
      fontSize: 13,
      color: Colors.GRAY_TEXT,
      marginTop: 5,
    },
    oldValueBold: {
      fontWeight: 'bold',
      color: Colors.BLACK,
    },
  });
};

export default createStyles;
