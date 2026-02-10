import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    popup: {
      width: '90%',
      maxWidth: 400,
      backgroundColor: '#fff',
      borderRadius: 6,
      overflow: 'hidden',
    },
    iconContainer: {
      alignSelf: 'center',
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: '#e8f4f1',
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 20,
    },
    infoContainer: {
      paddingTop: 30,
      paddingBottom: 12,
      paddingHorizontal: 25,
      backgroundColor: '#e8f4f1',
    },
    infoText: {
      fontSize: 12,
      color: '#333',
      textAlign: 'center',
      marginBottom: 8,
    },
    activateContainer: {
      paddingHorizontal: 30,
      paddingBottom: 22,
      paddingTop: 15,
      alignItems: 'center',
    },
    activateTitle: {
      fontSize: 14,
      fontWeight: '500',
      color: '#333',
      marginBottom: 14,
      textAlign: 'center',
    },
    buttonGroup: {
      flexDirection: 'row',
      gap: 10,
    },
    button: {
      paddingVertical: 8,
      paddingHorizontal: 14,
      minWidth: 82,
      borderRadius: 4,
    },
    btnPrimary: {
      backgroundColor: '#f9491f',
    },
    btnPrimaryText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
    },
    btnOutline: {
      borderWidth: 1,
      borderColor: '#67809e',
      backgroundColor: '#fff',
    },
    btnOutlineText: {
      color: '#67809e',
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
    },
  });
}
export default createStyles;
