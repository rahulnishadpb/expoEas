import {Platform, StyleSheet} from 'react-native';
import {margin, padding} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    paddingHorizontal: '5%',
  },
  enterTitle: {
    width: '90%',
    fontSize: 17,
    fontWeight: '500',
    textAlign: 'left',
    color: Colors.V2_Text,
    marginBottom: '1%',
  },
  modalView: {
    backgroundColor: Colors.WHITE,
    borderRadius: 20,
    ...padding('10%', 0),
    alignItems: 'center',
    shadowColor: Colors.CARD_BORDER,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    height: '100%',
  },
  titleContainer: {
    width: '90%',
    fontSize: 17,
    fontWeight: '500',
    textAlign: 'left',
    color: Colors.V2_Text,
    marginBottom: '2.5%',
  },
  backdrop: {
    height: '50%',
    width: '100%',
    backgroundColor: Colors.BACKDROP_DARK,
    opacity: 0.9,
  },
  errorMsg: {
    fontSize: 12,
    color: 'red',
    ...margin(5, 0),
  },

  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '90%',
  },
  inputContainer: {width: '90%'},
  button: {
    width: '50%',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.BLUE_D1,
  },
  resendOtpButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  resendOtpButtonText: {
    color: Colors.BLUE_D1,
    width: 88,
    fontSize: 15,
    fontWeight: '500',
    alignSelf: 'center',
  },
  resendOtpButtonTextDisabled: {
    color: Colors.GRAY_TEXT,
    width: 88,
    
    fontSize: 15,
    fontWeight: '500',
    alignSelf: 'center',
  },
  verifiedLoader: {
    ...margin(40, 0, 0, 4),
  },
  verifiedLoaderImg: {
    height: 40,
    width: 40,
    alignSelf: 'center',
  },
  countdownText: {
    alignSelf: 'center',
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
}
export default createStyles;