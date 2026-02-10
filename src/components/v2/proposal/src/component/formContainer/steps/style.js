import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      marginBottom: 10,
      paddingHorizontal: 16,
    },
    stepsRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      position: 'relative',
    },
    stepWrapper: {
      flex: 1,
      alignItems: 'center',
      position: 'relative',
    },
    step: {
      alignItems: 'center',
      zIndex: 2,
      backgroundColor: 'transparent',
    },
    connectorLine: {
      position: 'absolute',
      top: 16,
      left: '50%',
      right: '-50%',
      height: 2,
      backgroundColor: Colors.GRAY_LIGHT,
      zIndex: 1,
    },
    connectorLineComplete: {
      backgroundColor: Colors.SUCCESS,
    },
    circle: {
      backgroundColor: Colors.WHITE,
      width: 32,
      height: 32,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 2,
      borderColor: Colors.BORDER_LIGHT,
      borderWidth: 1,
    },
    circleText: {
      color: Colors.GRAY_DARK,
      fontWeight: '600',
      fontSize: 14,
    },
    circleTextActive: {
      color: Colors.WHITE,
      fontWeight: 'bold',
    },
    circleCurrent: {
      backgroundColor: Colors.PRIMARY,
      borderWidth: 2,
      borderColor: Colors.PRIMARY_LIGHT,
    },
    circleComplete: {
      backgroundColor: Colors.SUCCESS,
    },
    circleError: {
      backgroundColor: Colors.ERROR,
      borderWidth: 2,
      borderColor: Colors.ERROR_LIGHT,
    },
    circleDisabled: {
      backgroundColor: Colors.WHITE,
      opacity: 1,
    },
    label: {
      marginTop: 8,
      fontSize: 12,
      textAlign: 'center',
      color: Colors.TEXT_SECONDARY,
      fontWeight: '400',
      lineHeight: 14,
      maxWidth: 80,
    },
    labelCurrent: {
      color: Colors.PRIMARY,
      fontWeight: '600',
    },
    labelComplete: {
      color: Colors.TEXT_PRIMARY,
      fontWeight: '500',
    },
    labelError: {
      color: Colors.ERROR,
      fontWeight: '500',
    },
    labelDisabled: {
      color: Colors.TEXT_DISABLED,
      opacity: 0.6,
    },
    checkIconColor: Colors.WHITE,
  });
};

export default createStyles;
