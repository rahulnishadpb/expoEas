import { StyleSheet } from 'react-native';
import {
  generateboxBottomShadowStyle,
  margin,
  padding,
} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    headerMainContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      ...padding('2.5%', '3%', 0, '3%'),
      justifyContent: 'space-between',
    },
    pbHeaderLogo: {
      height: 31,
      width: 31,
      justifyContent: 'flex-start',
    },
    // pbHeaderBellIcon: {
    //   height: 31,
    //   width: 31,
    //   ...margin(0, '5%', 0, 0),
    // },
    pbHeaderMenuIcon: {
      height: 31,
      width: 31,
      stroke: 'black',
    },
    // verticalThreeDots: {
    //   height: 5,
    //   width: 5,
    //
    //   ...margin(2, 2, 2, 2),
    //   borderRadius: 5,
    //   transform: [{rotate: '-90deg'}],
    //   backgroundColor: Colors.GRAY1,
    // },
    // verticalThreeDotsSection: {
    //   ...margin(2, 19, 2, 10),
    // },
    questionHeaderContainer: {
      flexDirection: 'row',
      width: '95%',
      justifyContent: 'space-between',
      ...margin('2.5%', '2.5%', '2%', '2.5%'),
    },
    initalHeaderContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      width: '95%',
      ...margin('2.5%', 0),
    },
    pbHeaderIcon: {
      height: 25,
      width: 160,
      alignSelf: 'center',
    },
    backLogo: {
      height: 28,
      width: 28,
      ...margin(0, 0, 0, '6.5%'),
    },
    iconImg: {
      height: 12,
      width: 12,
    },
    chatLogo: {
      height: 27,
      width: 27,
    },
    myAccountButton: {
      flexDirection: 'row',
      borderRadius: 10,
      borderColor: Colors.BLUE1,
      borderWidth: 1,
      height: 35,
      alignItems: 'center',
      justifyContent: 'center',
      ...padding(0, '3%'),
      ...margin('2.5%', 0),
    },
    myAccountButtonText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.BLUE1,
      alignItems: 'center',
      alignSelf: 'center',
      ...margin(0, 0, 0, 5),
    },
    adjacentTitle: {
      fontSize: 16,
      fontWeight: '600',
      textAlign: 'left',
      color: Colors.V2_Text,
      ...margin(0, '5%'),
    },

    // Quotes Header
    mainHeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '95%',
      marginHorizontal: '2.5%',
    },
    subHeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      width: '50%',
    },
    headerTitle: {
      fontWeight: 'bold',
      color: Colors.V2_Text,
      fontSize: 16,
    },
    text1: {
      fontSize: 16,
      color: Colors.BLUE_D1,
    },
    img1: {
      height: 18,
      width: 18,
      marginLeft: '5%',
    },
    img2: {
      height: 20,
      width: 20,
      marginLeft: '5%',
    },
    altPlaceholderView: {
      width: '95%',
      backgroundColor: Colors.WHITE,
      height: 60,
      marginHorizontal: '2.5%',
    },
    homeThemeContainer1: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    homelogo: {
      height: 40,
      width: 40,
    },
    iconBox: {
      width: 40,
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
    },
    themeLogo: {
      height: 20,
      width: 20,
    },
    homeThemeIconSecton: {
      flexDirection: 'row',
      marginRight: 10,
      gap: 10,
      alignItems: 'center',
    },
    bellIconContainer: {
      width: 40,
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
      opacity: 0.7
    },
    coinsButton: {
      marginRight: 8,
    },
    coinsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    coinsIcon: {
      fontSize: 16,
      marginRight: 4,
    },
    coinsText: {
      color: Colors.BLACK,
      fontSize: 14,
      fontWeight: '600',
    },
    homeThemeIconCntr:{
      width: 36,
      height: 36,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ...generateboxBottomShadowStyle(-2, 1, '#e5effe', 1, 10, 10, '#e5effe'),
  });
};
export default createStyles;
