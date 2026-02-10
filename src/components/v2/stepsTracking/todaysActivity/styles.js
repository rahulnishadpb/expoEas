import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../../utilities/Color';

const {width: screenWidth} = Dimensions.get('window');

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      padding: 16,
      marginTop: 20, 
      marginHorizontal: 16,
      backgroundColor: Colors.WHITE,
      borderRadius: 12,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    
    // Header Section
    headerSection: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      gap: 5,
    },
    title: {
      fontSize: 20,
      fontWeight: '500',
      color: Colors.V2_Text,
      letterSpacing: 0.3,
    },
    achievementRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.ACTIVITY_ACHIEVEMENT_BG,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
      gap: 6,
    },
    achievementText: {
      fontSize: 18,
      fontWeight: '600',
      color: Colors.ACTIVITY_ACHIEVEMENT_TEXT_GREEN,
      letterSpacing: 0.2,
    },
    
    // Progress Section
    progressSection: {
      alignItems: 'center',
      marginBottom: 24,
      marginTop: 30,
    },
    circularBackground: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      borderRadius: 140,
    },
    svgContainer: {
      position: 'relative',
      width: 280,
      height: 280,
      justifyContent: 'center',
      alignItems: 'center',
    },
    svgProgress: {
      position: 'absolute',
    },
    centerContent: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
      width: 200,
      height: 200,
      borderRadius: 100,
      overflow: 'hidden',
      shadowColor: Colors.ACTIVITY_SHADOW,
      shadowOffset: {
        width: 4,
        height: 6,
      },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 6,
    },
    centerImageStyle: {
      borderRadius: 40,
      marginTop: 50
    },
    walkIcon: {
      marginBottom: 12,
    },
    stepCount: {
      fontSize: 48,
      fontWeight: '800',
      color: Colors.ACTIVITY_STEP_COUNT,
      letterSpacing: -1,
      lineHeight: 52,
    },
    stepsLabel: {
      fontSize: 16,
      fontWeight: '700',
      color: Colors.ACTIVITY_STEPS_LABEL,
      letterSpacing: 2,
      marginTop: 4,
    },
    
    // Info Section
    infoSection: {
      marginBottom: 20,
      alignItems: 'center',
    },
    infoText: {
      fontSize: 18,
      fontWeight: '500',
      color: Colors.V2_Text,
      textAlign: 'center',
      letterSpacing: 0.1,
    },
    highlightText: {
      fontWeight: '700',
      color: '#7E9E6E',
    },

    highlightTextRank1: {
      fontWeight: '700',
      color: '#7E9E6E',
    },
    
    // Terms Section
    termsSection: {
      alignItems: 'center',
      marginTop: 8,
      marginBottom: 16,
    },
    termsText: {
      fontSize: 16,
      color: Colors.V2_Text,
      textAlign: 'center',
      flexDirection: 'row',
      alignItems: 'center',
    },
    termsLink: {
      fontSize: 16,
      color: '#0065FF',
      fontWeight: '500',
      textDecorationLine: 'underline',
      marginLeft: 2,
    },
  });
};

export default createStyles;
