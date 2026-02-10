import getColors from '../../../../../utilities/Color';
import {margin, padding} from '../../../../../utilities/Style';
const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    // Input Text Style Start
    inputMainContainer: {
      flex: 1,
      alignSelf: 'center',
      width: '100%',
    },
    inputInvestMainContainer: {
      alignSelf: 'center',
      width: '100%',
    },
    label: {
      position: 'absolute',
      top: 60,
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      ...margin(0, 0, 0, '5%'),
    },
    labelGray: {
      position: 'absolute',
      top: 60,
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      ...margin(0, 0, 0, '5%'),
    },
    labelText: {
      color: Colors.BLUE_D1,
      fontWeight: '500',
      fontSize: 14,
      alignSelf: 'center',
    },
    labelTextGray: {
      color: Colors.GRAY1,
      fontWeight: '500',
      fontSize: 16,
      opacity: 0.5,
    },
    labelTextError: {
      color: Colors.RED,
      fontWeight: '500',
      fontSize: 14,
      alignSelf: 'center',
    },
    input: {
      fontSize: 16,
      ...margin('5%', 0, 0, 0),
      ...padding('5%'),
      borderRadius: 6,
      borderWidth: 1,
      color: Colors.V2_Text,
      borderColor: Colors.BLUE_D1,
      ...(Platform.OS == 'android' && {height: 55}),
    },
    inputError: {
      fontSize: 16,
      ...margin('5%', 0, 0, 0),
      ...padding('5%'),
      borderRadius: 6,
      borderWidth: 1,
      color: Colors.V2_Text,
      borderColor: Colors.RED,
      ...(Platform.OS == 'android' && {height: 55}),
    },
    multiLineInput: {
      height: 200,
      textAlignVertical: 'top',
      fontSize: 16,
      ...margin(13, 0, 0, 0),
      ...padding(16, 10, 17, 20),
      borderRadius: 6,
      borderWidth: 1,
      color: Colors.V2_Text,
      borderColor: Colors.BLUE_D1,
    },
    multiLineInputError: {
      height: 200,
      textAlignVertical: 'top',
      fontSize: 16,
      ...margin(13, 0, 0, 0),
      ...padding(16, 10, 17, 20),
      borderRadius: 6,
      borderWidth: 1,
      borderColor: Colors.RED,
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },

    // Input Text Style End

    inputWhatappMainContainer: {
      alignSelf: 'center',
      width: '100%',
    },

    inputContainer: {
      flexDirection: 'row',
      height: 55,
      ...margin('5%', 0, 0, 0),
      ...padding(0, '5%'),
      alignItems: 'center',
      borderRadius: 6,
      borderWidth: 1,
      borderColor: Colors.BLUE_D1,
      width: '100%',
    },
    inputContainerError: {
      flexDirection: 'row',
      height: 55,
      ...margin('5%', 0, 0, 0),
      ...padding(0, '5%'),
      alignItems: 'center',
      borderRadius: 6,
      borderWidth: 1,
      borderColor: Colors.RED,
      width: '100%',
    },
    disabledInputContainer: {
      flexDirection: 'row',
      height: 55,
      ...margin('5%', 0, 0, 0),
      ...padding(0, '5%'),
      alignItems: 'center',
      borderRadius: 6,
      borderWidth: 1,
      backgroundColor: Colors.DISABLE_GRAY,
      borderColor: Colors.GRAY,
      width: '100%',
    },
    inputTextContainer: {
      width: '100%',
    },
    inputTextContainerFocused: {
      width: '100%',
    },
    inputWhatappTextContainer: {
      flexDirection: 'row',
      ...margin(0, 10, 0, 0),
    },
    NumText: {
      fontSize: 16,
      color: Colors.V2_Text,
      opacity: 0.6,
      ...padding(0, 5, 0, 5),
    },
    inputTextNumber: {
      fontSize: 16,
      color: Colors.V2_Text,
      width: '80%',
      backgroundColor: Colors.WHITE,
    },
    disabledInputTextNumber: {
      fontSize: 16,
      color: Colors.V2_Text,
      width: '80%',
      backgroundColor: Colors.DISABLE_GRAY,
      color: Colors.GRAY,
    },
    inputWhatappNumber: {
      fontSize: 20,
      width: '100%',
      color: Colors.V2_Text,
    },

    chevronImg: {height: 15, width: 15, ...margin(2.5, 5)},

    // Whatapp input Modal Css
    textInputModalSection: {
      flexDirection: 'row',
      ...padding(10, 10),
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
      color: Colors.V2_Text,
    },
    countryFlagLogo: {
      width: 20,
      height: 20,
    },
    whatsappDivider: {
      borderRightWidth: 1,
      borderColor: Colors.V2_Text,
      height: 20,
      ...margin(0, 5),
    },
    modalCloseSection: {
      flexDirection: 'row',
      ...margin(10, 20),
      alignItems: 'center',
    },
    modalCloseSectionText: {
      fontSize: 16,
      ...margin(5, 20),
      color: Colors.V2_Text,
    },
    isPrimaryOrDeleteButton: {
      flexDirection: 'row',
      position: 'absolute',
      bottom: 18,
      right: 10,
      alignItems: 'center',
    },
    backDrop: {
      height: '50%',
      width: '100%',
      backgroundColor: '#253857',
      opacity: 0.9,
    },
    modalView: {
      marginTop: Platform.OS == 'android' ? '-10%' : '-60%',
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
    primaryText: {
      fontSize: 11,
      color: Colors.V2_Text,
      fontWeight: '500',
    },
  });
};
export default createStyles;
