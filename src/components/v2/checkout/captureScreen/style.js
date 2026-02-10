import {Platform, StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  cameraContainer: {
    flex: 1,
    marginTop: '-10%',
  },
  camera: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  signatureContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.WHITE,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  signature: {
    flex: 1,
    width: '100%',
    height: '100%',
  },

  previewContainer2: {
    height: '40%',
    width: '90%',
    borderColor: Colors.V2_Text,
    justifyContent: 'center',
    borderWidth: 2,
    padding: 1,
    marginBottom: '5%',
    borderStyle: 'dashed',
  },

  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'stretch',
  },
  buttonMainContainer: {
    paddingVertical: 10,
    backgroundColor: Colors.TRANSPARENT,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  container2: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  header: {
    paddingHorizontal: 10,
    paddingTop: 10,

    backgroundColor: Colors.WHITE,
  },

  buttonContent: {
    width: '47%',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '100%',
  },
  text: {
    color: Colors.V2_Text,
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'left',
    fontWeight: '600',
    letterSpacing: 2.2,
  },
  text2: {
    color: Colors.V2_Text,
    fontSize: 14,
    lineHeight: 18,
    marginBottom: 12,
    textAlign: 'left',
    fontWeight: '500',
    letterSpacing: 1,
  },
  text3: {
    color: Colors.V2_Text,
    fontSize: 14,
    lineHeight: 24,
    marginBottom: 12,
    textAlign: 'left',
    fontWeight: '500',
  },
  resendCodeText: {
    color: Colors.BLUE_D1,
    fontWeight: '500',
    paddingLeft: 3,
  },
  successFullyResendText: {
    color: Colors.GREEN,
    fontWeight: '500',
    fontSize: 14,
  },
});
}
export default createStyles;