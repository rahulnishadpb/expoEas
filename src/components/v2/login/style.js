import {Platform, StyleSheet} from 'react-native';
import {margin, padding} from '../../../utilities/Style';

import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    flex1: {
      flex: 1,
    },
    flexRow: {
      flexDirection: 'row',
    },
    alignCenter: {
      alignItems: 'center',
    },
    flex1WithBG: {
      flex: 1,
      backgroundColor: Colors.LIGHT_BLUE,
    },
    flex3: {
      flex: 3,
    },
    loginMainContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
      ...padding(60, 24, 0, 24),
    },
    pbLogoImgCenter: {
      alignItems: 'center',
      marginTop: 150,
    },
    headerText: {
      fontSize: 24,
      fontWeight: '500',
      color: Colors.V2_Text,
      width: '100%',
    },
    formTitle: {
      width: '100%',
      fontSize: 18,
      fontWeight: '500',
      marginBottom: 18,
      color: Colors.OTP_SHADE,
    },
    formInput: {
      flexDirection: 'row',
      paddingBottom: 5,
      alignItems: 'center',
    },
    formInputInvalid: {
      flexDirection: 'row',
      paddingBottom: 5,
      alignItems: 'center',
    },
    formInputNumber: {
      fontSize: 18,
      fontWeight: '500',
      color: Colors.OTP_SHADE,
      marginRight: 6,
    },
    formInputTextNumber: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.PLACEHOLDER_TEXT_DARK,
      ...margin(0, 0, 0, 10),
    },
    spaceBottom: {
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: Colors.BLUE_D1,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 10,
      paddingHorizontal: 12,
      height: 60,
      width: '100%',
    },
    otpBottom: {
      width: '100%',
      borderRadius: 10,
      ...padding('4.0%'),
      backgroundColor: Colors.BLUE_D1,
    },
    otpBottomDisabled: {
      width: '100%',
      borderRadius: 10,
      ...padding('4.0%'),
      backgroundColor: Colors.GRAY_OTP,
    },
    otpBottomText: {
      textAlign: 'center',
      color: 'white',
      fontSize: 16,
      fontWeight: '500',
    },
    otpBottomTextDisabled: {
      textAlign: 'center',
      color: Colors.GRAY1,
      fontSize: 14,
      fontWeight: '500',
    },
    otpBottomLoading: {
      textAlign: 'center',
      color: Colors.BLUE_D1,
      fontSize: 50,
    },
    pbLogoImage: {
      width: 221,
      height: 35,
      ...margin('2.5%', 0, '10%', 0),
    },
    countryFlagLogo: {
      width: 30,
      height: 15,
      ...margin('0%', '2%', 0, 0),
    },
    termAndPolicy: {
      width: '100%',
      fontSize: 10,
      textAlign: 'center',
      color: Colors.BLACK1,
      alignSelf: 'center',
    },
    termAndPolicyBlue: {
      color: Colors.BLUE_D1,
      fontSize: 10,
    },
    skipLogin: {
      position: 'absolute',
      top: 20,
      zIndex: 20,
      right: 10,
      color: Colors.BLUE_D1,
      fontSize: 16,
      marginTop: 10,
    },
    termAndPolicyBlue1: {
      color: Colors.BLUE_D1,
      fontSize: 10,
      textAlign: 'center',
      textDecorationLine: 'underline',
    },
    termAndPolicySection: {
      marginTop: 30,
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center'
    },
    requestOtp: {
      flexDirection: 'row',
      justifyContent: 'center',
      width: '100%',
      marginTop: 20,
    },
    isNumberInvalid: {
      color: Colors.RED1,
      fontSize: 14,
      marginBottom: 20,
      textAlign: 'center',
    },
    enviromentText: {
      fontSize: 10,
      fontWeight: '600',
      color: 'white',
      backgroundColor: Colors.BLUE_D1,
    },

    // Login V2 stylesheet
    loginMainContainer1: {
      flex: 1,
    },
    mobileNumberText: {
      fontSize: 18,
      fontWeight: '500',
      color: Colors.BLACK1,
      textAlign: 'center',
    },
    whatsappContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      width: '100%',
      borderRadius: 10,
      borderWidth: 0.5,
      borderColor: Colors.GREEN_LINE1,
      ...padding('2.5%'),
      marginTop: 20,
      backgroundColor: Colors.GREEN_WHITE,
    },
    img2: {
      width: 25,
      height: 25,
    },
    whatsappText: {
      color: Colors.GREEN_LINE1,
      fontSize: 16,
      fontWeight: '500',
      textAlign: 'center',
      ...margin('1.5%'),
    },
    screen: {
      flex: 1,
      backgroundColor: Colors.LOGIN_BG,
      overflow: 'hidden',
      flexDirection: 'column-reverse',
    },

    //
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    backgroundImage: {
      width: 300,
      height: 300,
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    buttons: {
      position: 'absolute',
      bottom: 50,
    },
    //
  });
};
export default createStyles;