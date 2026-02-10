import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      marginVertical: 10,
    },
    label: {
      marginBottom: 6,
      fontWeight: '600',
      fontSize: 14,
    },
    info: {
      fontWeight: 'normal',
      fontSize: 12,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    codeContainer: {
      paddingHorizontal: 10,
      paddingVertical: 18,
      borderWidth: 1,
      borderColor: '#ccc',
      borderTopLeftRadius: 6,
      borderBottomLeftRadius: 6,
      backgroundColor: Colors.DUSTY_WHITE,
      height: 55,
    },
    codeText: {
      fontSize: 14,
      color: Colors.BLACK,
    },
    input: {
      flex: 1,
      paddingHorizontal: 10,
      paddingVertical: 12,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderLeftWidth: 0,
      borderTopRightRadius: 6,
      borderBottomRightRadius: 6,
      height: 55,
      fontSize: 14,
      paddingLeft: 25,
      justifyContent: 'center',
      fontWeight: 'normal',
      color: Colors.V2_Text,
    },
    errorContainer: {
      borderColor: 'red',
    },
    errorInput: {
      borderColor: 'red',
    },
    errorMsg: {
      color: 'red',
      marginTop: 4,
      fontSize: 12,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: '#00000088',
    },
    modalContainer: {
      maxHeight: '60%',
      backgroundColor: Colors.WHITE,
      padding: 16,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
    },
    searchInput: {
      padding: 8,
      borderColor: Colors.borderBottomColor,
      borderWidth: 1,
      marginBottom: 12,
      borderRadius: 6,
    },
    option: {
      paddingVertical: 12,
      borderBottomColor: '#eee',
      borderBottomWidth: 1,
    },
  });
};
export default createStyles;
