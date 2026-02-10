import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      marginTop: 10,
      marginBottom: -10,
      marginRight: 15,
    },
    checkboxContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 5,
    },
    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 6,
    },
    chkBox: {
      borderColor: Colors.BLUE2,
      borderWidth: 1,
    },
    checkedIconColor: Colors.BLUE1,
    uncheckedIconColor: Colors.BLUE2,
    errorTxt: {
      marginTop: 10,
    },
    checkText: {
      marginLeft: 8,
      color: Colors.BLACK,
    },
    label: {
      fontWeight: 'bold',
      marginBottom: 8,
      color: Colors.TEXT_PRIMARY,
    },
  });
};

export default createStyles;

