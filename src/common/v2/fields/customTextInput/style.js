import { margin, padding } from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const { StyleSheet } = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    inputMainContainer: {
      flex: 1,
      alignSelf: 'center',
      width: '100%',
      marginBottom:10,
    },
    inputInvestMainContainer: {
      alignSelf: 'center',
      width: '100%',
    },
    primaryText: {
      fontSize: 12,
      color: Colors.V2_Text,
    },
    inputWhatappMainContainer: {
      alignSelf: 'center',
      width: '100%',
    },
    mobileNoText: {
      fontWeight: '500',
      fontSize: 16,
      color: Colors.V2_Text,
      marginVertical: 8,
    },
    label: {
      position: 'absolute',
      top: 13,
      left: 15,
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      fontSize: 14,
    },
    labelGray: {
      position: 'absolute',
      top: 55,
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      ...margin(0, 0, 0, 20),
    },
    labelText: {
      color: Colors.BLUE_D1,
      fontWeight: '400',
      ...margin(0, 5),
      color: Colors.SELECT_BLUE,
      fontSize: 14,
    },
    labelTextGray: {
      color: Colors.GRAY1,
      fontWeight: '500',
      fontSize: 14,
      ...margin(5, 0),
    },
    labelTextError: {
      color: Colors.RED,
      fontWeight: '500',
      ...margin(0, 5),
      top: 5,
    },
    input: {
      height: 55,
      fontSize: 14,
      marginBottom: 10, // keep consistent margin
      paddingLeft: 16,
      justifyContent: 'center',
      fontWeight: 'normal',
      color: Colors.V2_Text,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      borderRadius: 10,
    },
    chevronImg1: {
      height: 20,
      width: 30,
    },
    inputError: {
      height: 55,
      fontSize: 16,
      marginBottom: 10, // same as input
      paddingLeft: 25,
      color: Colors.V2_Text,
      fontWeight: 'normal',
      justifyContent: 'center',
      borderRadius: 10,
      borderWidth: 0.8,
      borderColor: Colors.RED,
    },
    multiLineInput: {
      height: 200,
      textAlignVertical: 'top',
      fontSize: 16,
      ...margin(13, 0, 0, 0),
      ...padding(16, 10, 17, 20),
      borderRadius: 6,
      borderWidth: 0.8,
      color: Colors.V2_Text,
      borderColor: Colors.BLUE_D1,
    },
    multiLineInputError: {
      // height: 200,
      textAlignVertical: 'top',
      fontSize: 16,
      ...margin(13, 0, 0, 0),
      ...padding(16, 10, 17, 20),
      borderRadius: 6,
      borderWidth: 0.8,
      borderColor: Colors.RED,
    },
    inputContainer: {
      flexDirection: 'row',
      fontSize: 16,
      ...margin(13, 0, 0, 0),
      ...padding(0, 0, 5, 20),
      borderRadius: 6,
      borderWidth: 0.8,
      borderColor: Colors.BLUE_D1,
    },
    disabledInputContainer: {
      backgroundColor: Colors.DISABLE_GRAY,
      borderColor: Colors.GRAY,
    },
    inputContainerError: {
      flexDirection: 'row',
      fontSize: 16,
      ...margin(13, 0, 0, 0),
      ...padding(0, 207, 5, 20),
      borderRadius: 6,
      borderWidth: 0.8,
      borderColor: Colors.RED,
    },
    inputTextContainer: {
      width: 1,
      height: 15,
      backgroundColor: Colors.V2_Text,
      ...margin(17, 1, 0, 0),
    },
    inputTextContainerFocused: {
      width: 1,
      height: 15,
      backgroundColor: Colors.V2_Text,
      ...margin(17, 1, 0, 0),
    },
    inputWhatappTextContainer: {
      flexDirection: 'row',
      ...margin(0, 10, 0, 0),
    },
    NumText: {
      fontSize: 16,
      color: Colors.V2_Text,
      opacity: 0.6,
      ...padding(12, 5, 0, 0),
    },
    inputTextNumber: {
      fontSize: 16,
      width: '100%',
      color: Colors.V2_Text,
    },
    disabledInputTextNumber: {
      fontSize: 16,
      width: '100%',
      color: Colors.GRAY,
    },
    inputWhatappNumber: {
      fontSize: 20,
      width: '50%',
      color: Colors.V2_Text,
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
    chevronImg: { height: 15, width: 15, ...margin('70%', 5, 0, 5) },

    // Whatapp input Modal Css
    textInputModalSection: {
      flexDirection: 'row',
      ...padding(0, 10),
      ...margin(10, 20),
      alignItems: 'center',
      borderWidth: 0.5,
      borderColor: Colors.BLUE_D1,
    },
    searchIcon: {
      height: 20,
      width: 20,
      ...margin('0%', '5%', 0, 0),
    },
    textDobTextSection: {
      width: '80%',
      fontSize: 18,
      fontWeight: '500',
    },
    countryFlagLogo: {
      width: 20,
      height: 20,
      ...margin('50%', '5%', 0, 0),
    },
    modalCloseSection: {
      flexDirection: 'row',
      ...margin(10, 20),
      alignItems: 'center',
    },
    modalCloseSectionText: {
      fontSize: 16,
      fontWeight: 'bold',
      ...margin(5, 20),
      color: Colors.V2_Text,
    },
    whatsappDivider: {
      borderRightWidth: 1,
      borderColor: Colors.V2_Text,
      height: 20,
      ...margin(15, 5),
    },

    isPrimaryOrDeleteButton: {
      flexDirection: 'row',
      position: 'relative',
      justifyContent: 'flex-end',
      marginHorizontal: 10,
      marginBottom: -20,
      bottom: '11%',
      alignItems: 'center',
    },
    backDrop: {
      height: '50%',
      width: '100%',
      backgroundColor: Colors.BACKDROP_DARK,
      opacity: 0.9,
    },
    modalView: {
      marginTop: '-10%',
      backgroundColor: 'white',
      borderRadius: 20,
      ...padding('10%', 0),
      height: '100%',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
  });
};

export default createStyles;
