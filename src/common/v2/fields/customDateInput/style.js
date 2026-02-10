import getColors from '../../../../utilities/Color';
const {StyleSheet} = require('react-native');

const createStyles = isDarkMode => {
  const Colors = getColors(isDarkMode);

  return StyleSheet.create({
    containerWrapper: {
      marginBottom: 25,
    },
    container: {
      height: 55,
      fontSize: 14,
      paddingLeft: 20,
      paddingVertical: 0,
      justifyContent: 'center',
      fontWeight: 'normal',
      color: Colors.V2_Text,
      borderRadius: 10,
      borderWidth: 0.8,
      // marginTop: 8,
      borderColor: Colors.Border_Gray,
      backgroundColor: Colors.WHITE,
    },
    dateText: {
      fontSize: 14,
      color: Colors.V2_Text,
      fontWeight: 'normal',
    },
    label: {
      position: 'absolute',
      left: 15,
      top: 16,
      fontSize: 14,
      fontWeight: 'normal',
      color: Colors.GRAY1,
    },
    labelWithValue: {
      position: 'absolute',
      top: -10,
      left: 15,
      fontWeight: 'normal',
      backgroundColor: Colors.WHITE,
      // color: Colors.BLUE_D1,
      fontSize: 14,
      paddingHorizontal: 8,
      paddingVertical: 2,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      backgroundColor: Colors.WHITE,
      borderRadius: 10,
      paddingHorizontal: 20,
      height: 55,
    },
    input: {
      flex: 1,
      fontSize: 14,
      color: Colors.V2_Text,
      height: '100%',
      fontWeight: 'normal',
    },
    icon: {
      marginLeft: 10,
      tintColor: Colors.icon,
    },
    errorText: {
      fontSize: 12,
      color: Colors.RED,
      marginTop: 4,
    },
    disabled: {
      backgroundColor: Colors.disabled,
    },
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 10,
      alignItems: 'center',
    },
    doneButton: {
      fontSize: 16,
      color: 'blue',
      marginBottom: 10,
      textAlign: 'right',
      alignSelf: 'flex-end',
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
  });
};

export default createStyles;
