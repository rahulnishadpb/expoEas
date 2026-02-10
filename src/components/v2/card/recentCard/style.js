import {Platform, StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  generateboxBottomShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    // New card styles matching RecentSearchCard design exactly
    cardWrapper: {
      position: 'relative',
      marginVertical: 6,
      marginTop: 20,
    },
    cardContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 12,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
      zIndex: 2,
      borderWidth: 1,
      borderColor: Colors.CARD_BORDER || '#E0E0E0',
      position: 'relative',
    },
    categoryTag: {
      position: 'absolute',
      alignSelf: 'flex-start',
      top: -20,
      left: 3,
      borderTopLeftRadius: 4,
      borderTopRightRadius: 4,
    },
    categoryTagText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.V2_Text,
      padding: 3,
    },
    mainText: {
      fontSize: 14,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      marginBottom: 4,
      marginTop: 8,
      paddingRight: 30,
    },
    subtitleText: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.V2_Text,
      opacity: 0.7,
      marginBottom: 4,
    },
    dateText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.V2_Text,
      opacity: 0.6,
      marginTop: 4,
    },
    chevronContainer: {
      position: 'absolute',
      right: 16,
      top: 16,
      justifyContent: 'center',
      alignItems: 'center',
    },
    chevronIcon: {
      width: 20,
      height: 20,
    },

    // Legacy styles (kept for backward compatibility)
    recentSearchCard: {
      borderColor: Colors.GRAY,
      borderWidth: Platform.OS == 'android' ? 0.7 : 0,
      width: '100%',
      height: 70,
      borderRadius: 7,
      backgroundColor: Colors.WHITE,
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      ...margin(-5, 8, 2, 1),
    },
    recentSearchCardWithoutNum: {
      borderColor: Colors.GRAY,
      borderWidth: Platform.OS == 'android' ? 0.7 : 0,
      width: '100%',
      height: 70,
      borderRadius: 7,
      backgroundColor: Colors.WHITE,
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      ...margin(15, 8, 2, 1),
    },
    cardSection1: {
      width: '20%',
      ...padding('4%', 0),
    },
    cardSection2: {
      width: '55%',
      marginHorizontal: '7%',
      ...padding('5%', 0),
    },
    cardSection3: {
      width: '10%',
      ...padding('4%'),
    },
    productCountText: {
      alignSelf: 'center',
      paddingTop: 1,
      color: Colors.LIGHT_BLUE,
    },
    heading1: {
      width: '100%',
      fontSize: 12,
      textAlign: 'left',
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    heading2: {
      width: '100%',
      fontSize: 9,
      marginTop: 8,
      marginLeft: 4,
      textAlign: 'center',
      fontWeight: '500',
      color: Colors.LIGHT_TEXT_V2,
    },
    heading3: {
      width: '100%',
      ...margin(5, 0, 0, 0),
      textAlign: 'left',
      fontSize: 10,
      fontWeight: '500',
      color: Colors.LIGHT_TEXT_V2,
    },
    pbHeaderLogo: {
      height: 30,
      width: 35,
      alignSelf: 'center',
    },
    ...generateboxBottomShadowStyle(-2, 2, '#a9c8ff', 0.3, 5, 5, '#a9c8ff'),
    ...generateBoxTopShadowStyle(2, -2, '#a9c8ff', 0.3, 5, 5, '#a9c8ff'),

    // RecentCardContainerStyle
    recentSearchSection: {
      ...margin(15, 0, 6, 0),
    },
    recentSearchCardWrap: {
      ...margin(0, 0, 10, 16),
      width: 260,
    },
    recentSearch: {
      flexDirection: 'row',
      ...margin('0.5%', 0, '0.5%', 0),
      alignItems: 'center',
    },
    recentSearchText: {
      width: '70%',
      fontSize: 14,
      fontWeight: '600',
      textAlign: 'left',
      color: Colors.V2_Text,
      ...margin(0, '13%', 0, '3%'),
    },
    recentSearchSeeAll: {
      width: '20%',
      fontSize: 14,
      fontWeight: '500',
      color: Colors.BLUE_D1,
    },
    countNumberCircle: {
      zIndex: 1,
      height: 20,
      width: 20,
      backgroundColor: Colors.GREEN,
      borderRadius: 100,
      position: 'relative',
      top: 10,
      left: '90%',
    },
    rightChevron: {
      alignItems: 'center',
      top: 0,
      left: '60%',
    },
    icons: {
      width: 22,
      height: 22,
    },
    compareAndBuy: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.TITLE_TEXT,
    },
    checkboxCheckedCricular: {
      width: 24,
      height: 24,
      borderRadius: 50,
      borderWidth: 2,
      borderColor: Colors.BLUE1,
      backgroundColor: Colors.BLUE1,
      marginRight: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxUncheckedCricular: {
      width: 24,
      height: 24,
      borderRadius: 50,
      borderWidth: 2,
      borderColor: Colors.GRAY1,
      marginRight: 10,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.WHITE,
    },
    checkmark: {
      color: Colors.WHITE,
      fontSize: 14,
    },
    extraWidth: {
      width: 20,
    },
  });
};
export default createStyles;
