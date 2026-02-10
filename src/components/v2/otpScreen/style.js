const {StyleSheet} = require('react-native');

import getColors from '../../../utilities/Color';
import {margin, padding} from '../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    OtpMainContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
      ...padding(0, '5%'),
    },
    confirmOtpText: {
      color: Colors.V2_Text,
      fontSize: 24,
      fontWeight: '500',
      ...margin('1.5%', 0),
    },
    enterOtpTextContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      marginLeft: 30,
      ...padding('1.5%'),
    },
    enterOtpText: {
      color: Colors.V2_Text,
      textAlign: 'center',
      fontSize: 16,
    },
    enterOtpTextBlue: {
      color: Colors.BLUE_D1,
      fontSize: 18,
      fontWeight: '500',
      ...margin(0, '0.5%'),
    },
    penIcon: {
      width: 15.5,
      height: 15.5,
      ...margin(0, '5%'),
    },
    verifiedOtpButtonContainer: {
      ...margin('1%', 0),
      width: '100%',
    },
    verifiedOtpButton: {
      width: '100%',
      ...padding('5%'),
      backgroundColor: Colors.BLUE_D1,
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
    verifiedOtpButtonDisabled: {
      width: '100%',
      ...padding('5%'),
      backgroundColor: Colors.GRAY,
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
    verifiedOtpButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '500',
    },
    resendOtpButtonContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    resendOtpButtonText: {
      color: Colors.BLUE_D1,
      textAlign: 'center',
      marginLeft: 20,
      fontSize: 15,
      fontWeight: '500',
    },
    resendOtpButtonTextDisabled: {
      color: Colors.GRAY_TEXT,
      textAlign: 'center',
      fontSize: 15,
      fontWeight: '500',
    },
    isLoadingContainter: {
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      backgroundColor: Colors.LOGIN_BG,
      ...margin('12%', 0),
    },
    verifiedLoader: {
      ...margin('10%', 0, '2%'),
      justifyContent: 'center',
      alignItems: 'center',
    },
    verifiedLoaderImg: {
      height: 40,
      width: 40,
    },
    countdownText: {
      color: Colors.RED,
      textAlign: 'center',
    },
    otpResentSuccessfullyText: {
      alignSelf: 'center',
      fontSize: 15,
      fontWeight: '500',
      color: Colors.GREEN1,
    },
    otpResentSuccessfullyImg: {
      height: 20,
      width: 20,
    },
    //
    OtpMainContainer1: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.LOGIN_BG,
    },
    centerSection: {
      justifyContent: 'center',
    },
    enterOtpText1: {
      color: Colors.V2_Text,
      textAlign: 'center',
      fontWeight: '500',
      fontSize: 18,
      ...margin('5%', 0),
    },
    errorText: {
      color: Colors.RED,
      textAlign: 'center',
      fontSize: 14,
      marginTop: 10,
    },
  });
};
export default createStyles;
