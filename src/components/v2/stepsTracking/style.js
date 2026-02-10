import {Platform, StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';
import {margin, padding} from '../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: Platform.OS == 'ios' ?  40 : 10,
      backgroundColor: '#fff',
    },
    scrollContainer: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 20,
    },
    
    stepCounterCard: {
      backgroundColor: Colors.WHITE,
      ...margin('3%', '4%', '3%', '4%'),
      ...padding('6%'),
      borderRadius: 16,
      alignItems: 'center',
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 4,
    },
    stepCounterTitle: {
      fontSize: 16,
      color: Colors.GRAY_TEXT,
      marginBottom: 8,
      fontWeight: '500',
    },
    stepCounterNumber: {
      fontSize: 48,
      fontWeight: 'bold',
      color: Colors.BLUE1,
      marginBottom: 4,
    },
    stepCounterGoal: {
      fontSize: 14,
      color: Colors.GRAY_TEXT,
      marginBottom: 16,
    },
    progressBarContainer: {
      width: '100%',
      height: 8,
      backgroundColor: Colors.LIGHT_GRAY,
      borderRadius: 4,
      overflow: 'hidden',
    },
    progressBar: {
      height: '100%',
      backgroundColor: Colors.BLUE1,
      borderRadius: 4,
    },
    
    // Weekly Progress Card
    weeklyCard: {
      backgroundColor: Colors.WHITE,
      ...margin('2%', '4%', '3%', '4%'),
      ...padding('5%'),
      borderRadius: 12,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginBottom: 12,
    },
    weeklySteps: {
      fontSize: 28,
      fontWeight: 'bold',
      color: Colors.GREEN,
      marginBottom: 4,
    },
    weeklyGoalText: {
      fontSize: 14,
      color: Colors.GRAY_TEXT,
    },
    
    // Challenges Card
    challengesCard: {
      backgroundColor: Colors.WHITE,
      ...margin('2%', '4%', '3%', '4%'),
      ...padding('5%'),
      borderRadius: 12,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    challengeItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 0.5,
      borderBottomColor: Colors.LIGHT_GRAY,
    },
    challengeText: {
      fontSize: 16,
      color: Colors.V2_Text,
      flex: 1,
    },
    challengeReward: {
      fontSize: 14,
      color: Colors.BLUE1,
      fontWeight: '500',
    },
    
    // Settings Button
    settingsButton: {
      backgroundColor: Colors.WHITE,
      ...margin('2%', '4%', '5%', '4%'),
      ...padding('4%'),
      borderRadius: 12,
      borderWidth: 1,
      borderColor: Colors.LIGHT_GRAY,
      alignItems: 'center',
    },
    settingsButtonText: {
      fontSize: 16,
      color: Colors.BLUE1,
      fontWeight: '500',
    },
  });
};

export default createStyles;
