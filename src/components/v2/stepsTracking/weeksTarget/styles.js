import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../../utilities/Color';

const {width: screenWidth} = Dimensions.get('window');

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      paddingHorizontal: 16,
      paddingVertical: 20,
      marginHorizontal: 14,
      marginTop: 20,
      backgroundColor: Colors.WHITE,
      borderRadius: 16,
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 8,
      overflow: 'visible',
    },
    
    // Header Section
    headerSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 24,
    },
    titleContainer: {
      flex: 1,
    },
    title: {
      fontSize: 22,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginBottom: 4,
      letterSpacing: 0.3,
    },
    dateRange: {
      fontSize: 16,
      fontWeight: '400',
      color: Colors.GRAY_TEXT,
      letterSpacing: 0.2,
    },
    navigationContainer: {
      flexDirection: 'row',
      gap: 8,
    },
    navButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: Colors.LIGHT_GRAY4,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
    },
    navButtonDisabled: {
      backgroundColor: Colors.LIGHT_GRAY3,
      shadowOpacity: 0,
      elevation: 0,
    },
    
    // Chart Section
    chartSection: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      gap: '3%',
      alignItems: 'flex-end',
      paddingHorizontal: 0,
      marginBottom: 24,
      minHeight: 150,
      overflow: 'visible',
    },
    dailyBarContainer: {
      alignItems: 'center',
      minWidth: 35,
      maxWidth: 50,
      overflow: 'visible',
      zIndex: 1,
    },
    dailyBarContainerHovered: {
      zIndex: 9999,
    },
    barChart: {
      width: 28,
      backgroundColor: Colors.WEEKS_REMAINING,
      borderRadius: 4,
      overflow: 'hidden',
      marginBottom: 12,
      position: 'relative',
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    
    // Progress Bar (filled portion) - at the bottom
    progressBar: {
      width: '100%',
      borderRadius: 4,
      borderRadius: 4,
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
    },
    
    // Remaining Bar (unfilled portion with stripes) - at the top
    remainingBar: {
      width: '100%',
      backgroundColor: Colors.WEEKS_REMAINING,
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      borderTopLeftRadius: 4,
      borderTopRightRadius: 4,
    },
    stripeLine: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      width: 3,
      backgroundColor: Colors.WEEKS_STRIPED,
    },
    
    // Day Labels
    dayLabel: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.GRAY_TEXT,
      textAlign: 'center',
      letterSpacing: 0.2,
    },
    dayLabelHovered: {
      color: Colors.ACTIVITY_STEP_COUNT,
      fontWeight: '600',
    },
    
    // Hover States
    barChartHovered: {
      shadowColor: Colors.ACTIVITY_STEP_COUNT,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    progressBarHovered: {
      // Gradient colors will be handled in the component
      opacity: 0.9,
    },
    
    // Tooltip Styles
    tooltip: {
      position: 'absolute',
      bottom: '100%',
      left: '50%',
      marginLeft: -30, // Half of tooltip width for centering
      marginBottom: 8,
      zIndex: 99999,
      elevation: 99999,
    },
    tooltipContent: {
      backgroundColor: Colors.V2_Text,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 8,
      alignItems: 'center',
      minWidth: 60,
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 99999,
    },
    tooltipSteps: {
      fontSize: 14,
      fontWeight: '700',
      color: Colors.WHITE,
      textAlign: 'center',
    },
    tooltipLabel: {
      fontSize: 10,
      fontWeight: '400',
      color: Colors.WEEKS_TOOLTIP_GRAY,
      textAlign: 'center',
      marginTop: 2,
    },
    tooltipArrow: {
      width: 0,
      height: 0,
      borderLeftWidth: 6,
      borderRightWidth: 6,
      borderTopWidth: 6,
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      borderTopColor: Colors.V2_Text,
      alignSelf: 'center',
    },
    
    // Hot Streak Section (Legacy - keeping for backward compatibility)
    hotStreakContainer: {
      marginTop: 8,
    },
    hotStreakContent: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.WEEKS_HOT_STREAK_BG,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: Colors.WEEKS_HOT_STREAK_BORDER,
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 4,
    },
    hotStreakIcon: {
      fontSize: 24,
      marginRight: 12,
    },
    hotStreakTextContainer: {
      flex: 1,
    },
    hotStreakTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: Colors.V2_Text,
      marginBottom: 2,
      letterSpacing: 0.3,
    },
    hotStreakSubtitle: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.TITLE_TEXT,
      lineHeight: 18,
      letterSpacing: 0.2,
    },
    
    // Streak Card Section (New component)
    streakCardContainer: {
      marginTop: 8,
    },
    streakCardContent: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.WEEKS_HOT_STREAK_BG,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: Colors.WEEKS_HOT_STREAK_BORDER,
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 4,
    },
    streakCardIcon: {
      fontSize: 20,
      marginTop: -2
    },
    streakCardTextContainer: {
      flex: 1,
    },
    streakCardTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: Colors.V2_Text,
      marginBottom: 2,
      letterSpacing: 0.3,
    },
    streakCardSubtitle: {
      marginTop: 5,
      fontSize: 14,
      fontWeight: '500',
      color: Colors.TITLE_TEXT,
      lineHeight: 18,
      letterSpacing: 0.2,
    },
  });
};

export default createStyles;
