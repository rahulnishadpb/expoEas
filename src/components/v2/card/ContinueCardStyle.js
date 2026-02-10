import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../utilities/Style';

const createStyles = () => {
  return StyleSheet.create({
    cardWrapper: {
      width: 220,
      height: 260,
      borderRadius: 8,
      overflow: 'visible',
    },
    card: {
      width: '100%',
      height: '100%',
      borderRadius: 8,
      padding: 12,
    },
    topSubContainer: {
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      ...padding('3%'),
      marginTop: 71,
      marginBottom: 12,
      position: 'relative',
    },
    bottomSubContainer: {
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      padding: 6,
      marginBottom: 1,
    },
    backgroundImageStyle: {
      borderRadius: 8,
      opacity: 0.4,
    },
    tintOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: 8,
      opacity: 0.5,
    },
    gradientOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: 8,
    },
    patternOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: 0.1,
      backgroundColor: 'transparent',
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: '#ffffff',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      marginTop: -32,
      marginBottom: 8,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
      zIndex: 10,
    },
    icon: {
      width: 20,
      height: 20,
    },
    contentContainer: {
      // justifyContent: 'flex-start',
      // flexShrink: 1,
      // flex: 1,
      // marginBottom: 8,
    },
    expandableContent: {
      overflow: 'hidden',
    },
    title: {
      fontSize: 11,
      fontWeight: '700',
      color: '#333333',
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 10,
      fontWeight: '500',
      color: '#666666',
      textAlign: 'center',
    },
    renewalDate: {
      fontSize: 10,
      fontWeight: '400',
      color: '#888888',
      textAlign: 'center',
    },
    progressContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      ...margin('3%', 0, '2%', 0),
    },
    progressBarBackground: {
      flex: 1,
      height: 4,
      backgroundColor: '#E0E0E0',
      borderRadius: 2,
      overflow: 'hidden',
      ...margin('0%', '2%', 0, 0),
    },
    progressBarFill: {
      height: '100%',
      backgroundColor: '#FF4444',
      borderRadius: 4,
    },
    progressText: {
      fontSize: 12,
      fontWeight: '600',
      color: '#FF4444',
      minWidth: 35,
    },
    buttonContainer: {
      width: '100%',
      marginTop: 4,
    },
    button: {
      backgroundColor: 'transparent',
      borderRadius: 8,
      paddingVertical: 8,
      paddingHorizontal: 16,
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
    },
    buttonBooked: {
      backgroundColor: '#FFFFFF',
    },
    buttonText: {
      fontSize: 13,
      fontWeight: '600',
      color: '#333333',
    },
    buttonTextBooked: {
      color: '#333333',
    },
  });
};

export default createStyles;
