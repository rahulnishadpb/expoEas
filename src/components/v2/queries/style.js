import {margin, padding} from '../../../utilities/Style';
import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    screen: {
      backgroundColor: Colors.WHITE,
    },
    scrollTalkContainer: {
      backgroundColor: Colors.LIGHT_BLUE_DR,
      justifyContent: 'space-between',
      borderBottomLeftRadius: 30,
      borderBottomRightRadius: 30,
      flexDirection: 'row',
      ...padding('1.5%'),
    },
    talkContainer: {
      justifyContent: 'center',
      flexDirection: 'row',
      ...padding('1.5%'),
    },
    talk1Section: {
      width: '45%',
      ...margin('1.5%'),
      ...padding('1.5%'),
    },
    talk2Section: {
      width: '45%',
      justifyContent: 'center',
      alignItems: 'center',
      ...margin('1.5%'),
      ...padding('1.5%'),
    },
    innerContainer: {
      width: '90%',
      backgroundColor: Colors.FORM_BG,
      borderWidth: 0.4,
      borderRadius: 7,
      borderColor: Colors.BORDER_CHAT,
      alignItems: 'center',
      flexDirection: 'row',
      ...padding('4.5%'),
      ...margin('1.5%'),
    },
    innerContainer1: {
      width: '90%',
      backgroundColor: Colors.FORM_BG,
      borderWidth: 0.4,
      borderRadius: 7,
      borderColor: Colors.BORDER_CHAT,
      alignItems: 'center',
      flexDirection: 'row',
      ...padding('4.5%'),
      ...margin('1.5%'),
    },
    talkText: {
      color: Colors.BLUE1,
      marginBottom: 10,
      fontSize: 14,
      fontWeight: 'bold',
    },
    scrolltalkText: {
      textAlign: 'center',
      color: Colors.V2_Text,
      fontSize: 16,
      fontWeight: 'bold',
    },
    expertText: {
      color: Colors.GRAY5,
      fontSize: 12,
      fontWeight: '500',
    },
    workingHour: {
      color: Colors.GRAY5,
      fontSize: 10,
      fontWeight: '500',
    },
    chatText: {
      width: '50%',
      fontSize: 12,
      color: Colors.V2_Text,
      marginLeft: 15,
      fontWeight: '500',
    },

    callText: {
      fontSize: 12,
      color: Colors.V2_Text,
      marginLeft: 15,
      fontWeight: '500',
    },
    queryDetailsContainer: {
      flexDirection: 'row',
      ...margin('1.5%'),
      ...padding('2.5%'),
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    myQueryTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      ...margin('1.5%', '0.5%', '1.5%', '1.5%'),
    },
    raiseaQueryContainer: {
      width: '40%',
      borderColor: Colors.BLUE_D1,
      backgroundColor: Colors.LIGHT_BLUE_DR,
      borderWidth: 0.5,
      borderRadius: 8,
      ...padding('2.5%'),
    },
    raiseaQueryText: {
      textAlign: 'center',
      fontSize: 14,
      color: Colors.BLUE_D1,
      fontWeight: '500',
    },
    titleText: {
      color: Colors.V2_Text,
      fontSize: 14,
      fontWeight: '400',
      ...margin('2.5%', '0.5%', '1.5%', '1.5%'),
    },
    queryStatusButtonContainer: {
      flexDirection: 'row',
      width: '90%',
      ...margin('0%', '2.5%', '2.5%'),
    },
    allStatusButton: {
      borderWidth: 0.5,
      borderRadius: 20,
      marginHorizontal: 5,
      marginBottom: 4,
      backgroundColor: Colors.BLUE_THEME,
      borderColor: Colors.BLUE_THEME,
      justifyContent: 'center',
      alignItems: 'center',
    },

    openStatusButton: {
      borderWidth: 0.5,
      borderRadius: 20,
      marginHorizontal: 5,
      marginBottom: 4,
      borderColor: Colors.BLUE_THEME,
      justifyContent: 'center',
      alignItems: 'center',
    },
    allStatusButtonText: {
      color: Colors.WHITE,
      fontSize: 13,
      fontWeight: '400',
      ...padding(5),
    },
    openStatusButtonText: {
      color: Colors.BLUE_THEME,
      fontSize: 13,
      fontWeight: '400',
      ...padding(5),
    },
    closeStatusButtonText: {
      alignItems: 'center',
      color: Colors.V2_Text,
      fontsize: 15,
      fontWeight: '600',
      justifyContent: 'center',
      paddingVertical: '5%',
    },
    productNameContainer: {
      backgroundColor: Colors.BORDER_CHAT,
      borderTopRightRadius: 15,
      borderBottomRightRadius: 15,
    },
    insuranceCardNameText: {
      color: 'white',
      textAlign: 'center',
      fontSize: 12,
      // ...padding('0.5%', '1.5%', '1.5%', '0.5%'),
    },
    providerLogo: {
      height: 50,
      width: 100,
      resizeMode: 'cover',
    },
    productLogo: {
      justifyContent: 'space-between',
      flexDirection: 'row',
    },
    errMsg: {fontSize: 16, color: Colors.RED, fontWeight: '400'},
    emptyStateContainer: {
      alignItems: 'center',
      marginTop: '10%',
    },
    text1: {
      fontSize: 18,
      marginBottom: '10%',
      color: Colors.V2_Text,
      fontWeight: '500',
    },

    // New Header Styles
    headerContainer: {
      backgroundColor: Colors.BLUE1, // Dark blue background
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0, // Add subtle grid pattern effect
      padding: 16,
    },
    headerContent: {
      flexDirection: 'row',
      alignItems: 'flex-start', // Changed from 'center' to 'flex-start' for left alignment
    },
    titleContainer: {
      flex: 1,
    },
    closeButton: {
      marginLeft: 12,
      marginTop: 4,
      padding: 4,
      alignSelf: 'flex-start',
    },
    closeIcon: {
      width: 24,
      height: 24,
    },
    backButton: {
      marginRight: 12,
      alignSelf: 'flex-start',
      alignContent: 'center',
    },
    backIcon: {
      width: 24,
      height: 24,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: Colors.WHITE,
      marginBottom: 8,
      textAlign: 'left', // Explicitly set left alignment
    },
    headerSubtitle: {
      fontSize: 14,
      color: Colors.HEADER_SUBTITLE,
      fontWeight: '400',
      textAlign: 'left', // Explicitly set left alignment
    },

    // New Tab Styles
    tabContainer: {
      backgroundColor: Colors.WHITE,
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: Colors.LIGHT_BLUE_BORDER,
    },
    tabScrollView: {
      flexGrow: 0,
    },
    tabScrollContent: {
      paddingHorizontal: 20,
      alignItems: 'center',
    },
    tabButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 8,
      marginRight: 20,
      borderBottomWidth: 2,
      borderBottomColor: 'transparent',
      position: 'relative',
    },
    activeTabButton: {
      borderBottomColor: Colors.BLUE1,
    },
    tabButtonText: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.TAB_INACTIVE_TEXT,
      marginRight: 8,
    },
    activeTabButtonText: {
      color: Colors.BLUE1,
      fontWeight: '600',
    },
    badge: {
      backgroundColor: Colors.WHITE1,
      borderRadius: 12,
      paddingHorizontal: 8,
      paddingVertical: 2,
      minWidth: 24,
      alignItems: 'center',
    },
    activeBadge: {
      backgroundColor: Colors.BLUE1,
    },
    badgeText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.TAB_INACTIVE_TEXT,
    },
    activeBadgeText: {
      color: Colors.WHITE,
    },

    // FAB Styles
    fabButton: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: Colors.BLUE1,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 4.65,
    },
    fabIcon: {
      fontSize: 24,
      color: Colors.WHITE,
      fontWeight: 'bold',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
export default createStyles;
