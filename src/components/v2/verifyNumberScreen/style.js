import {margin, padding} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';
import {StyleSheet} from 'react-native';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    checkBoxMinus: {
      ...margin(0, 15, 0, 15),
      height: 25,
      width: 25,
      borderRadius: 100,
      borderWidth: 1,
      borderColor: Colors.GRAY1,
    },
    checkBoxMinusDisabled: {
      ...margin(0, 15, 0, 15),
      height: 25,
      width: 25,
      borderRadius: 100,
      borderWidth: 1,
      borderColor: Colors.GRAY1,
      opacity: 0.5,
    },
    addContainer: {
      flexDirection: 'row',
      width: '40%',
    },
    checkText: {
      fontSize: 17,
      color: Colors.V2_Text,
      fontWeight: '700',
      alignSelf: 'center',
    },
    checkboxContainer: {
      flexDirection: 'row',
      width: '60%',
      alignItems: 'center',
    },
    headerContainer: {
      flexDirection: 'row',
      width: '100%',
      alignItems: 'center',
      marginBottom: '5%',
      justifyContent: 'space-between',
    },
    labelText: {
      color: Colors.V2_Text,
      fontSize: 15,
      fontWeight: '500',
    },
    subDescription: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.V2_Text,
    },
    descriptionHeading: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    subTitleContainer: {
      width: '95%',
      ...margin('1.5%', '2.5%'),
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },

    //  CompoundInput

    mainContainer: {
      backgroundColor: Colors.WHITE,
      paddingHorizontal: '2.5%',
      paddingTop: '2.5%',
    },
    backdrop: {
      flex: 1,
      width: '100%',
      backgroundColor: '#253857',
      opacity: 0.9,
    },
    crossSection: {
      textAlign: 'right',
      fontSize: 14,
      color: Colors.V2_Text,
    },

    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerText: {
      fontSize: 15,
      fontWeight: '500',
      marginBottom: '2.5%',
      color: Colors.V2_Text,
    },
    // headerText: {
    //   fontSize: 24,
    //   fontWeight: '500',
    //   color: '#253858',
    //   width: '100%',
    // },
    formTitle: {
      width: '100%',
      fontSize: 18,
      fontWeight: '500',
      marginBottom: 18,
      color: Colors.OTP_SHADE,
    },
    formInput: {
      flexDirection: 'row',
      borderBottomColor: Colors.BLUE_D1,
      borderBottomWidth: 2,
      paddingBottom: 5,
      alignItems: 'center',
    },
    formInputInvalid: {
      flexDirection: 'row',
      borderBottomColor: Colors.RED,
      borderBottomWidth: 2,
      paddingBottom: 5,
      alignItems: 'center',
    },
    formInputNumber: {
      fontSize: 18,
      fontWeight: '500',
      color: Colors.OTP_SHADE,
      ...margin(0, 0, 0, '2%'),
    },
    formInputTextNumber: {
      fontSize: 24,
      fontWeight: '500',
      color: Colors.V2_Text,
      ...margin(0, 0, 0, 10),
    },
    spaceBottom: {
      ...margin(0, 0, '10%', 0),
    },
    otpBottom: {
      borderRadius: 31,
      width: '100%',
      ...padding('5%'),
      backgroundColor: Colors.BLUE_D1,
    },
    otpBottomDisabled: {
      borderRadius: 31,
      width: '100%',
      ...padding('5%'),
      backgroundColor: Colors.GRAY10,
    },
    otpBottomText: {
      textAlign: 'center',
      color: Colors.WHITE,
      fontSize: 16,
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
      fontSize: 12,
      textAlign: 'left',
      color: Colors.V2_Text,
      alignSelf: 'center',
    },
    termAndPolicyBlue: {
      color: Colors.BLUE_D1,
    },
    termAndPolicySection: {
      marginTop: '8%',
    },
    requestOtp: {
      flexDirection: 'row',
      justifyContent: 'center',
    },
    isNumberInvalid: {
      color: Colors.RED1,
      fontSize: 13,
      ...margin(8, 0, 0, 0),
      height: 16,
    },
    enviromentText: {
      color: Colors.WHITE,
      fontSize: 12,
      fontWeight: '600',
      backgroundColor: Colors.LIGHTEST_BLUE,
    },

    // OTP screen

    OtpMainContainer: {
      ...padding(0, '2.5%'),
    },
    confirmOtpText: {
      color: Colors.V2_Text,
      fontSize: 24,
      fontWeight: '500',
      ...margin('1.5%', 0),
    },
    enterOtpTextContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
    },
    enterOtpText: {
      color: Colors.GRAY_TEXT,
      fontSize: 18,
      ...margin('5%', 0),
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
      ...margin('10%', 0),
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
      width: '100%',
    },

    resendOtpButtonText: {
      color: Colors.BLUE_D1,
      fontSize: 15,
      fontWeight: '500',
    },
    resendOtpButtonTextDisabled: {
      color: Colors.GRAY_TEXT,
      fontSize: 15,
      fontWeight: '500',
    },
    isLoadingContainter: {
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      backgroundColor: Colors.WHITE,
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
  });
};
export default createStyles;
