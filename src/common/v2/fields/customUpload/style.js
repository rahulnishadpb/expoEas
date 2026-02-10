import {margin, padding} from '../../../../utilities/Style';

import getColors from '../../../../utilities/Color';

const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      width: '100%',
      position: 'relative',
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 20, // Ensures space for title
    },
    title: {
      position: 'absolute',
      left: 10,
      color: Colors.BLUE1,
      fontWeight: '500',
      backgroundColor: Colors.WHITE,
      paddingHorizontal: 4,
      textAlign: 'left',
      zIndex: 1,
    },
    uploadText: {
      color: Colors.BLUE1,
      fontSize: 14,
      fontWeight: '500',
      width: '80%',
      marginRight: 5,
    },
    uploadMainContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: Colors.WHITE,
      height: 50,

      borderColor: Colors.BLUE1,
      borderRadius: 8,
      borderWidth: 1,
      width: '100%',
      paddingHorizontal: '5%',
    },
    uploadMainContainerError: {
      borderColor: Colors.RED,
    },
    placeholderText: {
      fontSize: 16,
      color: Colors.GRAY2,
    },
    viewText: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.WHITE,
    },
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    dropdown: {
      backgroundColor: Colors.WHITE,
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      borderRadius: 8,
      borderColor: Colors.GRAY3,
      borderWidth: 1,
      padding: 10,
    },
    option: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 8,
      borderBottomColor: Colors.GRAY3,
      borderBottomWidth: 0.5,
    },
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomColor: Colors.GRAY3,
      borderBottomWidth: 1,
      backgroundColor: Colors.WHITE,
    },
    headerText: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.BLUE_D1,
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
  });
};

export default createStyles;
