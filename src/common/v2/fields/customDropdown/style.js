import {StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';

const createstyle = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      width: '100%',
      marginTop: 6,
    },
    container1: {
      width: '100%',
      marginTop: 0,
      marginBottom: 25,
    },
    dropdown: {
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 10,
      paddingHorizontal: 20,
      paddingVertical: 0,
      justifyContent: 'center',
      position: 'relative',
      height: 55,
      backgroundColor: Colors.WHITE,
    },

    dropdownActive: {
      borderColor: Colors.BLUE_D1,
      borderWidth: 0.8,
    },
    labelWrapper: {
      position: 'absolute',
      left: 0,
      top: 0,
      right: 0,
      zIndex: 1,
      pointerEvents: 'none',
    },
    label: {
      position: 'absolute',
      left: 15,
      top: 13,
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      fontSize: 14,
    },
    labelFloat: {
      top: -10,
      fontSize: 14,
      backgroundColor: Colors.WHITE,
      paddingHorizontal: 8,
      paddingVertical: 2,
    },
    selectedText: {
      fontSize: 14,
      color: Colors.V2_Text,
      fontWeight: 'normal',
    },
    optionsWrapper: {
      marginTop: 6,
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 10,
      maxHeight: 200,
      backgroundColor: Colors.WHITE,
      overflow: 'hidden',
    },
    option: {
      padding: 12,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    optionText: {
      fontSize: 14,
      color: Colors.V2_Text,
      fontWeight: 'normal',
    },
    // =========Multiple style =======
    selectedContainer: {
      width: '90%',
      marginLeft: 0,
      paddingTop: 15,
      paddingLeft: 10,
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    labelWrapperMulti: {
      position: 'absolute',
      top: 19,
      left: 16,
      justifyContent: 'center',
      zIndex: 10,
      pointerEvents: 'none',
    },
    labelMulti: {
      fontSize: 14,
      color: '#888',
    },

    labelFloatMulti: {
      fontSize: 12,
      top: -25,
      backgroundColor: Colors.WHITE,
      paddingHorizontal: 4,
      color: Colors.SELECT_BLUE,
    },
    dropdowMulti: {
      borderWidth: 0.5,
      borderColor: Colors.Border_Gray,
      borderRadius: 8,
      justifyContent: 'center',
      position: 'relative',
      minHeight: 55,
    },
    // =========Multiple style =======
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#e0f0ff',
      borderRadius: 12,
      paddingHorizontal: 8,
      paddingVertical: 4,
      marginRight: 6,
      marginBottom: 6,
      height: 25,
    },
    pillText: {
      marginRight: 4,
      fontSize: 13,
      color: '#007bff',
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
  });
};

export default createstyle;
