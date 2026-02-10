import getColors from '../../../../utilities/Color';
import {padding} from '../../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    removeButtonContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      paddingHorizontal: '10%',
      paddingVertical: '10%',
    },
    outlineButtonDangerContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      borderColor: Colors.DARK_ORANGEBUTTON,
      borderWidth: 1,
      borderRadius: 5,
      ...padding('2.5%'),
      opacity: 0.7,
      backgroundColor: Colors.WHITE,
    },
    outlineButtonSuccessContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      borderColor: Colors.GREEN,
      borderWidth: 1,
      borderRadius: 5,
      ...padding('2.5%'),
      opacity: 0.7,
      backgroundColor: Colors.WHITE,
    },
    filledButtonContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      borderColor: Colors.DARK_ORANGEBUTTON,
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      borderWidth: 1,
      borderRadius: 5,
      paddingVertical: '15%',
      paddingHorizontal: '5%',
    },
    filledButtonDangerContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      borderColor: Colors.RED1,
      backgroundColor: Colors.RED1,
      borderWidth: 1,
      borderRadius: 5,
      paddingVertical: '15%',
      paddingHorizontal: '5%',
    },
    buttonTitleText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.DARK_ORANGEBUTTON,
    },
    buttonTitleText2: {fontSize: 14, fontWeight: '600', color: 'white'},
  });
};
export default createStyles;
