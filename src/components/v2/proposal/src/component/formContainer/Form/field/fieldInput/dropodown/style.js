import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    rootContainer: {
      // marginTop: 8,
      // marginBottom: -5,
      // backgroundColor: 'blue',
    },
    container: {
      // paddingVertical: 15,
    },
    dropdown: {
      height: 55,
      borderColor: Colors.Border_Gray,
      borderWidth: 0.8,
      borderRadius: 8,
      paddingHorizontal: 20,
      // backgroundColor: Colors.WHITE,
      // backgroundColor: 'red',
    },
    icon: {
      marginRight: 5,
      width: 20,
      height: 20,
  },
    label: {
      position: 'absolute',
      backgroundColor: Colors.WHITE,
      left: 22,
      top: -10,
      zIndex: 999,
      paddingHorizontal: 8,
      fontSize: 14,
    },
    labelText: {
      color: Colors.BLACK,
    },
    focusedLabel: {
      color: Colors.SELECT_BLUE,
    },
    placeholderStyle: {
      fontSize: 14,
      color: Colors.GRAY1,
      fontWeight: '500',
    },
    selectedTextStyle: {
      fontSize: 14,
      color: Colors.BLACK,
    },
    inputSearchStyle: {
      height: 40,
      fontSize: 14,
      color: Colors.BLACK,
      // backgroundColor: Colors.WHITE,
    },
    dropdownListContainer: {
      marginTop: 5,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 6,
      overflow: 'hidden',
      backgroundColor: Colors.WHITE,
    },
    dropdownItemContianer: {
      backgroundColor: Colors.WHITE,
    },
    dropdownItem: {
      paddingVertical: 12,
      paddingHorizontal: 16,
      backgroundColor: Colors.WHITE,
    },

    dropdownItemText: {
      color: Colors.BLACK,
      fontSize: 14,
    },

    selectedItem: {
      backgroundColor: Colors.CHECK_BLUE,
    },

    selectedItemText: {
      color: Colors.WHITE,
    },
  });
};

export default createStyles;

