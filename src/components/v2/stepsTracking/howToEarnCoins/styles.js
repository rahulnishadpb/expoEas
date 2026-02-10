import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../../utilities/Color';

const {width: screenWidth} = Dimensions.get('window');

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      paddingHorizontal: 16,
      paddingVertical: 20,
      backgroundColor: Colors.WHITE,
      marginHorizontal: 14,
      marginTop: 20,
      marginBottom: 20, 
      borderRadius: 16,
      shadowColor: Colors.STEPS_SHADOW,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 8,
    },
    headerSection: {
      marginBottom: 20,
      paddingHorizontal: 4,
    },
    title: {
      fontSize: 20,
      fontWeight: '700',
      color: Colors.V2_Text,
      marginBottom: 4,
    },
    subtitle: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.GRAY_TEXT,
      lineHeight: 18,
    },
    earningList: {
      gap: 18
    },
    earningItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 16,
      borderRadius: 12,
      backgroundColor: '#F3F4F6',
    },
    earningContent: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: Colors.EARN_ICON_BG,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12
    },
    textContent: {
      flex: 1,
      paddingRight: 12,
    },
    earningTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginBottom: 2,
      letterSpacing: 0.2,
    },
    earningSubtitle: {
      fontSize: 13,
      fontWeight: '500',
      color: Colors.V2_Text,
      lineHeight: 16,
      letterSpacing: 0.1,
    },
    coinsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.EARN_COINS_BG,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20
    },
    coinIcon: {
      width: 16,
      height: 16,
      borderRadius:8,
      marginRight: 4,
    },
    coinsText: {
      fontSize: 14,
      fontWeight: '700',
      color: Colors.EARN_COINS_TEXT,
      letterSpacing: 0.2,
    },
  });
};

export default createStyles;
