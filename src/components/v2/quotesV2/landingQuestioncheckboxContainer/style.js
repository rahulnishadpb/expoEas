import getColors from '../../../../utilities/Color';
import {padding, margin} from '../../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    optionContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
    },
    checkboxContainer: {
      width: '20%',
    },
    optionTextContainer: {
      width: '80%',
    },
    buttonText: {
      fontSize: 15,
      color: 'white',
      fontWeight: '600',
    },
    button: {
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
      ...padding('2.5%'),
    },
    subTitleContainer: {
      width: '100%',
      ...margin('5%', 0),
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    subTitle: {
      fontSize: 19,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    text11: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.V2_Text,
    },
    checkboxChecked: {
      width: 20,
      height: 20,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: Colors.WHITE,
      backgroundColor: Colors.BLUE_D1,
      marginRight: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxUnchecked: {
      width: 20,
      height: 20,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: Colors.GRAY1,
      marginRight: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkmark: {
      color: 'white',
      fontSize: 14,
    },
  });
};
export default createStyles;
