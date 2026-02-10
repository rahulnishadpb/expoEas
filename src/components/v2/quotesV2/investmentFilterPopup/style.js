import getColors from '../../../../utilities/Color';
import { margin, padding } from '../../../../utilities/Style';
import { StyleSheet, Platform, Dimensions } from 'react-native';
const { width } = Dimensions.get('screen');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    Container: {
      ...padding('1.5%'),
      flexDirection: 'row',
    },
    titleText: {
      fontSize: 16,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    crossSection: {
      fontSize: 18,
      textAlign: 'right',
    },
    chevronImage: {
      height: 10,
      width: 10,
      marginLeft: 4
    },
    investText: {
      fontSize: 11,
      color: Colors.V2_Text
    },
    investText11: {
      fontSize: 11,
      fontWeight: 'bold',
      color: Colors.V2_Text
    },
    investText12: {
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.V2_Text
    },
    inputMainContainer: {
      flex: 1,
      alignSelf: 'center',
      width: '100%',
    },
    inputTextNumber: {
      fontSize: 16,
      color: Colors.V2_Text,
      width: '80%',
      backgroundColor: Colors.WHITE,
    },
    investColumnSection: {
      ...padding('1.5%'),
      ...margin('1.5%'),
      width: '30%',
    },
    popupRowContainer: {
      width: '96%',
      borderColor: Colors.CARD_BORDER,
      backgroundColor: Colors.BG_DARK,
      borderWidth: 1,
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      borderRadius: 8,
      ...padding('1.5%'),
      ...margin('1.5%'),
    },
    imgbackground: {
      height: '100%',
      width: '100%',
    },
    halfmodalMainSection: {
      width: '94%',
      borderColor: Colors.GRAY,
      borderRadius: 7,
      borderWidth: 1,
      marginVertical: '2.5%',
      marginHorizontal: '3%',
      backgroundColor: Colors.WHITE,
    },
    backdrop: {
      flex: 1,
      width: '100%',
      backgroundColor: Colors.BACKDROP_DARK,
      opacity: 0.9
    },
    halfmodalCloseIcon: {
      height: 30,
      width: 30,
      position: 'absolute',
      bottom: 55,
      right: 0,
    },
    totalInvestmentContainer: {
      alignItems: 'center',
      ...padding('3.5%'),
      ...margin('2.5%'),
      borderRadius: 7,
      flexDirection: 'row',
      justifyContent: 'center',
      backgroundColor: Colors.SEAGREEN1,
    },
    totalText: {
      fontSize: 14,
      textAlign: 'center',
      fontWeight: 'bold',
    },
    totalText1: {
      fontSize: 14,
      textAlign: 'center',
      fontWeight: 'bold',
      color: 'black',
    },
    investmentFrequency: {
      alignItems: 'center',
      ...padding('1.5%'),
      ...margin('2.5%'),
      borderRadius: 7,
      borderWidth: 1,
      borderColor: Colors.GRAY,
    },
    bottomButton: {
      ...padding('1.5%'),
      ...margin('1.5%'),
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      alignItems: 'center',
      borderRadius: 6,
    },
    inputFieldContainer: {
      borderWidth: 1,
      borderColor: Colors.GRAY,
      borderRadius: 6,
      ...padding('3.5%'),
      ...margin('2.5%'),
      width: '96%',
      // alignSelf: 'center',
    },
    inputFieldContainer1: {
      borderWidth: 1,
      borderColor: Colors.GRAY,
      backgroundColor: Colors.SEAGREEN1,
      borderRadius: 6,
      ...padding('3.5%'),
      ...margin('2.5%'),
      width: '96%',
    },
    upperSection: {
      position: 'absolute',
      bottom: 38,
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      ...margin(0, 0, 0, 20),
    },
    buttonContainer: {
      backgroundColor: Colors.RED1,
      borderRadius: 7,
      alignItem: 'center',
      width: '96%',
      ...margin('1.5%'),
      ...padding('3.5%'),
    },
    buttonText: {
      fontSize: 13,
      fontWeight: 'bold',
      color: 'white',
      textAlign: 'center',
    },
    formContainer: {
      ...padding('1.5%'),
      ...margin('1.5%'),
    },
    NoncompoundInput: {
      ...margin(0, '5%', '3%', '5%'),
    },
    keyboardAvoidingView: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    modalContainer: {
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 20,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      zIndex: 2,
    },
    modalContent: {
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
};
export default createStyles;
