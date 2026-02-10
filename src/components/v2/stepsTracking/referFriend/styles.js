import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      marginTop: 24, 
      backgroundColor: Colors.WHITE,
      marginHorizontal: 12,
    },
    referCard: {
      borderRadius: 12,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
    },
    contentSection: {
      flex: 0.6,
      paddingRight: 16,
      justifyContent: 'center',
    },
    imageSection: {
      flex: 0.4,
      height: 160,
      justifyContent: 'center',
      alignItems: 'center',
      paddingLeft: 8,
    },
    title: {
      fontSize: 22,
      fontWeight: '700',
      color: Colors.V2_Text,
      marginBottom: 6,
      lineHeight: 28,
    },
    subtitle: {
      fontSize: 15,
      fontWeight: '400',
      color: Colors.V2_Text,
      marginBottom: 16,
      lineHeight: 20,
      letterSpacing: 0.3,
    },
    referButton: {
      backgroundColor: '#F16038',
      paddingHorizontal: 28,
      paddingVertical: 10,
      borderRadius: 6,
      alignSelf: 'flex-start',
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 4,
    },
    buttonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
      textAlign: 'center',
      letterSpacing: 0.5,
    },
    boldText: {
      fontWeight: '700',
      color: Colors.V2_Text,
    },
    referImage: {
      width: '100%',
      height: '100%',
      maxWidth: 160,
      maxHeight: 160,
      transform: [{scale: 1.6}],
    },
  });
};

export default createStyles;
