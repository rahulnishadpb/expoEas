import { StyleSheet } from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      paddingTop:0,
      // paddingBottom:16
    },
    headerRowTop: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      paddingBottom: 12,
      paddingTop: 8,
      marginBottom: 8,
      borderBottomWidth: 1,
      borderBottomColor: '#ebebeb',
      // paddingHorizontal: 20,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 0,
    },
    headerText: {
      fontWeight: '500',
      fontSize: 14,
      marginTop: -20,
      color: Colors.BLUE_D1,
      marginLeft: 20,
      minWidth: 120,
      textAlign: 'left',
    },
    checkboxContainer: {
      // marginTop: 8,
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: '#ebebeb', 
    },
    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    customCheckbox: {
      width: 20,
      height: 20,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: '#97a0af',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 8,
      
    },
    customCheckboxSelected: {
      backgroundColor: '#09b553', // Green checkbox when selected
      borderColor: '#09b553',
    },
    checkmark: {
      color: '#fff',
      fontSize: 14,
      fontWeight: 'bold',
    },
    label: {
      fontSize: 14,
      fontWeight: '500',
      color:Colors.V2_Text
    },
    counterWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    counterBtn: {
      width: 32,
      height: 32,
      borderRadius: 16,
      borderColor: Colors.SELECT_BLUE,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 4,
    },
    counterBtnText: {
      color: Colors.SELECT_BLUE,
      fontSize: 18,
      fontWeight: 'bold',
    },
    counterValueBox: {
      minWidth: 40,
      height: 32,
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 4,
      justifyContent: 'center',
      alignItems: 'center',
    },
    counterValueText: {
      fontSize: 16,
      fontWeight: '500',
      color:Colors.V2_Text
    },
    childFieldsContainer: {
      marginTop: 12,
    },
  });
};

export default createStyles;
