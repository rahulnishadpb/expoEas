import {StyleSheet} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    editWhatsappFloating: {
      marginLeft: 'auto'
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.4)',
      justifyContent: 'center',
      alignItems: 'center'
    },
    floatingWhatsappMobile: {
      backgroundColor: Colors.WHITE,
      borderRadius: 10,
      paddingTop: 24,
      paddingHorizontal: 20,
      paddingBottom: 20,
      width: '90%',
      maxHeight: '80%'
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 16,
      textAlign: 'center',
      color: Colors.TEXT_PRIMARY,
    },
    countrySelector: {
      flexDirection: 'row',
      width: '20%',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12
    },
    flagIcon: {
      width: 24,
      height: 18,
    },
    callingCodeText: {
      fontSize: 16,
      color: Colors.TEXT_PRIMARY,
    },
    inputWithPadding: {
      borderWidth: 1,
      borderColor: Colors.BORDER_COLOR,
      borderRadius: 6,
      width: '70%',
      padding: 12,
      fontSize: 14,
      marginBottom: 12,
      color: Colors.TEXT_PRIMARY,
    },
    radioSection: {
      alignItems: 'center',
      marginBottom: 16
    },
    floatingButtonGroup: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      marginTop: 10
    },
    cancelButton: {
      backgroundColor: Colors.GRAY_LIGHT,
      padding: 10,
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
      borderRadius: 6,
      overflow: 'hidden',
      color: Colors.TEXT_PRIMARY
    },
    updateButton: {
      backgroundColor: Colors.BLUE1,
      color: Colors.WHITE,
      padding: 10,
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'center',
      overflow: 'hidden',
      borderRadius: 6
    },
    radioDots: {
      width: 40,
      height: 22,
      backgroundColor: Colors.GRAY_DARK,
      borderRadius: 11,
      justifyContent: 'center'
    },
    radioDotsChecked: {
      backgroundColor: Colors.BLUE1
    },
    radioDotCircle: {
      height: 16,
      width: 16,
      marginLeft: 2,
      backgroundColor: Colors.WHITE,
      borderRadius: 8
    },
    radioDotCircleChecked: {
      marginLeft: 22
    },
    whatsappRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      justifyContent:'center',
      paddingVertical: 8,
    },
    whatsappText: {
      color: Colors.TEXT_SECONDARY,
      fontSize: 11,
      marginLeft: 6,
    },
    editText: {
      color: Colors.BLUE1,
      fontWeight: '600',
      marginLeft: 6,
      fontSize: 14,
    },
    whatsappIconColor: '#25D366',
  });
}
export default createStyles;
