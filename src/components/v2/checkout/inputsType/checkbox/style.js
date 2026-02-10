import getColors from '../../../../../utilities/Color';
const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    checkboxContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
    },
    checkboxHealthContainer: {
      width: '100%',
      flexDirection: 'row',
    },
    isCircularcheckboxChecked: {
      height: 24,
      width: 24,
      maxWidth: '10%',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: Colors.BLUE_D1,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    isCircularcheckboxUnChecked: {
      height: 24,
      width: 24,
      maxWidth: '10%',
      borderRadius: 12,
      borderWidth: 2,
      borderColor: Colors.GRAY_LINE,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
      backgroundColor: Colors.WHITE,
    },
    checkboxChecked: {
      width: 20,
      height: 20,
      maxWidth: '10%',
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
      maxWidth: '10%',
      borderRadius: 4,
      borderWidth: 2,
      borderColor: Colors.GRAY1,
      marginRight: 10,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.WHITE,
    },
    checkmark: {
      color: 'white',
      fontSize: 14,
    },
    dotMark: {
      height: 12,
      width: 12,
      borderRadius: 6,
      backgroundColor: Colors.BLUE_D1,
    },
    label: {
      fontSize: 16,
      color: Colors.GRAY1,
      width: '95%',
    },
    labelHealth: {
      fontSize: 14,
      color: Colors.YELLOW_TEXT1,
      width: '90%',
      fontWeight: '600',
    },
    labelWithImg: {
      fontSize: 13,
      color: Colors.V2_Text,
      width: '65%',
      marginRight: '2.5%',
      fontWeight: '700',
    },
    getWhatText: {
      color: Colors.DARK_PAYMENT1,
      fontWeight: '700',
      fontSize: 13,
    },
  });
};
export default createStyles;
