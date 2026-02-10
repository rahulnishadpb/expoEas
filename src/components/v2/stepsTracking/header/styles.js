import {StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';
import {margin, padding} from '../../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      backgroundColor: Colors.WHITE,
      marginTop: 10,
      ...padding('0%', '4%', '2%', '4%'),
    },
    leftSection: {
      flex: 1,
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
    },
    leftSectionContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    backButton: {
      paddingVertical: 8,
      paddingRight: 12,
    },
    backIcon: {
      color: Colors.V2_Text || '#000000',
    },
    userInfoContainer: {
      marginTop: 12,
      width: '100%',
    },
    welcomeText: {
      fontSize: 16,
      color: Colors.V2_Text || '#000000',
      marginBottom: 6,
      fontWeight: '400',
    },
    userNameText: {
      fontWeight: '600',
      color: Colors.V2_Text || '#000000',
    },
    rankContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    rankText: {
      fontSize: 16,
      color: Colors.V2_Text || '#000000',
      lineHeight: 22,
      fontWeight: '400',
    },
    rankNumberText: {
      fontWeight: '700',
      color: '#007AFF',
      fontSize: 16,
    },
    stepsNumberText: {
      fontWeight: '700',
      color: '#007AFF',
      fontSize: 16,
    },
    rightSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
    },
    
    // Left section styling
    mainTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      marginBottom: 6,
      letterSpacing: 0.3,
    },
    subtitle: {
      fontSize: 14,
      color: Colors.GRAY_TEXT,
      lineHeight: 18,
      fontWeight: '400',
    },
    
    // Coins section styling
    coinsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.WHITE,
      borderWidth: 1.5,
      borderColor: Colors.LIGHT_GRAY,
      borderRadius: 20,
      paddingVertical: 8,
      paddingHorizontal: 12,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    coinIcon: {
      width: 20,
      height: 20,
      marginRight: 6,
      resizeMode: 'contain',
    },
    coinsText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    
    // Sync button styling
    syncButton: {
      backgroundColor: Colors.PRIMARY_COLOR,
      borderRadius: 16,
      paddingVertical: 6,
      paddingHorizontal: 12,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    syncButtonText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.WHITE,
    },
    
    // Alternative coins container with background color
    coinsContainerColored: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.HEADER_BG_LIGHT,
      borderWidth: 1,
      borderColor: Colors.HEADER_BORDER_LIGHT,
      borderRadius: 20,
      paddingVertical: 8,
      paddingHorizontal: 12,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.08,
      shadowRadius: 2,
      elevation: 2,
    },
    
    // Responsive styles
    smallScreenTitle: {
      fontSize: 24,
    },
    smallScreenSubtitle: {
      fontSize: 13,
    },
    smallScreenCoins: {
      paddingVertical: 6,
      paddingHorizontal: 10,
    },
  });
};

export default createStyles;
