import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const { width, height } = Dimensions.get('window');

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.BLACK,
      position: 'relative',
    },
    closeButton: {
      position: 'absolute',
      top: 50,
      left: 20,
      zIndex: 10,
    },
    closeIcon: {
      fontSize: 30,
      color: Colors.WHITE,
    },
    captureContainer: {
      position: 'absolute',
      bottom: 50,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    },
    shutterOuter: {
      width: 80,
      height: 80,
      borderRadius: 40,
      borderWidth: 4,
      borderColor: Colors.WHITE,
      justifyContent: 'center',
      alignItems: 'center',
    },
    shutterInner: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: Colors.WHITE,
    },
    fullImage: {
      width,
      height,
      resizeMode: 'cover',
    },
    previewControls: {
      position: 'absolute',
      bottom: 30,
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 40,
      alignItems: 'center',
    },
    actionText: {
      color: Colors.WHITE,
      fontSize: 18,
      fontWeight: '600',
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.BLACK,
    },
    loadingText: {
      color: Colors.WHITE,
      marginTop: 10,
      fontSize: 16,
    },
    activityIndicatorColor: Colors.WHITE,
    cameraStyle: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
  });
}
export default createStyles;
