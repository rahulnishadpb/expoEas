import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    popUpOverlay: {
      position: 'absolute',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 15,
    },
    popUpInner: {
      alignItems: 'center',
      backgroundColor: Colors.WHITE,
      padding: 22,
      borderRadius: 10,
      position: 'relative',
      width: '100%',
      maxWidth: 400,
    },
    closeBtn: {
      position: 'absolute',
      right: 5,
      top: -22,
      backgroundColor: 'transparent',
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
    },
    closeIconColor: Colors.WHITE,
    popUpContent: {
      alignItems: 'center',
      width: '100%',
      paddingTop: 10,
    },
    warningIconColor: Colors.ORANGE,
    heading: {
      fontWeight: '500',
      fontSize: 18,
      color: Colors.TEXT_PRIMARY,
      textAlign: 'center',
      marginTop: 10,
      marginBottom: 0,
    },
    description: {
      fontSize: 14,
      color: Colors.TEXT_SECONDARY,
      paddingVertical: 5,
      marginBottom: 0,
      textAlign: 'center',
    },
    button: {
      backgroundColor: Colors.BLUE1,
      paddingVertical: 10,
      paddingHorizontal: 10,
      marginTop: 15,
      borderRadius: 4,
      minHeight: 40,
      minWidth: 120,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonText: {
      color: Colors.WHITE,
      fontSize: 14,
      fontWeight: '500',
    },
  });
}
export default createStyles;
