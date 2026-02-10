import getColors from '../../../utilities/Color';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
      ...padding('5%', '2.5%', 0),
    },
    subContainer: {
      ...margin(0, '5%'),
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      width: '100%',
    },
    text1: {
      fontSize: 22,
      fontWeight: '500',
      color: Colors.BLACK,
      ...margin(0, 0, '2.5%', 0),
    },
    text2: {fontSize: 13, fontWeight: '500', color: Colors.GRAY1},

    NoncompoundInput: {
      ...margin(0, '5%', '3%', '5%'),
    },

    fromContainer: {
      ...margin(10, '0%', '3%'),
    },
    containerStyle: {
      flex: 1,
      flexDirection: 'column',
      justifyContent: 'space-between',
      backgroundColor: Colors.WHITE,
    },

    // signupv2 style - - - //
    signupContainer1: {
      flex: 1,
      justifyContent: 'flex-start',
    },
    signupContainer: {
      flex: 1,
      backgroundColor: Colors.BLUE6,
    },
    titleSection: {
      justifyContent: 'center',
      alignItems: 'center',
      ...margin('12.5%', '2.5%', '10.5%', '2.5%'),
    },
    titleText: {
      fontSize: 22,
      color: Colors.BLACK,
      fontWeight: '600',
    },
    secondContainer: {
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      borderTopColor: Colors.BORDER1,
      flex: 1,
      marginTop: 10,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: -2, // Negative height applies shadow on top
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 5, // Required for Android shadow
    },
    detailsSection: {
      ...margin('2.5%'),
      ...padding('2.5%'),
    },
    selectText: {
      color: Colors.V2_Text,
      fontSize: 16,
      fontWeight: '400',
    },
    secondTitleText: {
      fontSize: 20,
      fontWeight: '500',
      color: Colors.BLACK,
      textAlign: 'center',
      marginTop: 20,
    },
    bottomContinueButton: {
      backgroundColor: Colors.SELECT_BLUE,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 18,
      borderRadius: 10,
      marginTop: 35,
      marginLeft: 18,
      marginRight: 18,
    },
    buttonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '400',
    },
    ...generateBoxTopShadowStyle(2, -4, '#a9c8ff', 0.7, 5, 5, '#a9c8ff'),
  });
};
export default createStyles;
