import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    overlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      top: 0,
      right: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      paddingHorizontal: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContainer: {
      maxWidth: 539,
      width: '100%',
      borderRadius: 6,
      backgroundColor: '#fff',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.16,
      shadowRadius: 6,
      elevation: 5,
      overflow: 'hidden',
    },
    modalHeader: {
      paddingVertical: 17,
      paddingHorizontal: 15,
      backgroundColor: '#f4f5f7',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: '500',
      lineHeight: 19,
      color: '#1f1f20',
      margin: 0,
    },
    closeButton: {
      backgroundColor: 'transparent',
      padding: 5,
    },
    modalBody: {
      paddingVertical: 42,
      paddingHorizontal: 57,
    },
    bodyText: {
      fontSize: 16,
      fontWeight: 'normal',
      lineHeight: 19,
      color: '#1f1f20',
      marginBottom: 29,
      textAlign: 'center',
    },
    boldText: {
      fontWeight: '500',
    },
    bodyFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    button: {
      paddingVertical: 10,
      paddingHorizontal: 13,
      borderRadius: 3,
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 40,
    },
    buttonOutline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: '#0c93fd',
    },
    buttonOutlineText: {
      color: '#0c93fd',
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
    },
    buttonFilled: {
      backgroundColor: '#0c93fd',
      marginLeft: 15,
    },
    buttonFilledText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
    },
  });
}
export default createStyles;
