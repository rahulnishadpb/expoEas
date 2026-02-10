import getColors from '../../../../utilities/Color';

const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    selectText: {
      color: Colors.BLUE10,
      fontWeight: '500',
      fontSize: 14,
    },
    genderWrapper: {
      flexDirection: 'row',
      borderRadius: 8,
      overflow: 'hidden',
      borderWidth: 1,
      // borderColor: Colors.LIGHT_BLUE_BORDER,
      borderColor: Colors.Border_Gray,
      marginBottom:20,
    },
    optionCard: {
      flex: 1,
      height: 53,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 10,
    },
    leftCard: {
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
    },
    rightCard: {
      borderTopRightRadius: 0,
      borderBottomRightRadius: 0,
    },
    selectedCard: {
      backgroundColor: Colors.CHECK_BLUE,
         borderTopRightRadius: 0,
      borderBottomRightRadius: 0,
    },
    unselectedCard: {
      backgroundColor: 'white',
    },
    iconImg: {
      width: 20,
      height: 20,
      marginBottom: 4,
      backgroundColor: Colors.WHITE,
      borderRadius: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconSelected: {
      tintColor: Colors.BLACK,
    },
    // iconUnselected: {
    //   tintColor: '#999',
    // },
    optionText: {
      fontSize: 10,
      fontWeight: '500',
      color: '#333',
    },
    selectedText: {
      color: 'white',
    },
  });
};
export default createStyles;
