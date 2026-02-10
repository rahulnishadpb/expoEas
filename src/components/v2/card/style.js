import {Platform, StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    Card: {
      width: '100%',
      height: 120,
      // backgroundColor: Colors.WHITE,
      // backgroundColor: 'green',
    },
    selectedCard: {
      width: '100%',
      height: 100,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
      backgroundColor: Colors.WHITE,
      borderWidth: Platform.OS == 'android' ? 0.7 : 0.5,
    },
    cardSection: {
      alignItems: 'center',
    },
    cardSection1: {},
    cardSection2: {
      width: '100%',
      marginTop:12,
      // backgroundColor: 'pink',
      justifyContent: 'center',
      alignItems: 'center'
    },
    cardSection2Full: {
      width: '100%',
      marginTop:18,
      // backgroundColor: 'red',
      justifyContent: 'center',
      alignItems: 'center'
    },
    cardSection2_1: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    heading1: {
      width: '90%',
      fontSize: 12,
      fontWeight: '500',
      color: Colors.V2_Text,
      textAlign: 'center',
      flexWrap: 'wrap'
    },
    heading1_1: {
      width: '100%',
      fontSize: 14,
      fontWeight: '500',
      color: Colors.V2_Text,
      textAlign: 'center',
    },
    seclectedheading1_1: {
      width: '100%',
      fontSize: 14,
      fontWeight: '500',
      color: Colors.BLUE1,
      textAlign: 'center',
    },
    heading2: {
      width: '100%',
      fontSize: 12,
      fontWeight: 'normal',
      color: Colors.V2_Text,
      ...margin('2%'),
      textAlign: 'center',
    },
    heading21: {
      width: '100%',
      height: 35,
      fontSize: 13,
      fontWeight: 'normal',
      color: Colors.V2_Text,
      textAlign: 'center',
      alignSelf: 'center',
      ...margin('-15%', 0, 0, '15%'),
    },
    heading3: {
      width: '100%',
      height: 35,
      fontSize: 13,
      fontWeight: 'normal',
      color: Colors.RED,
      textAlign: 'center',
      alignSelf: 'center',
    },
    selectedheading3: {
      width: '100%',
      height: 35,
      fontSize: 13,
      fontWeight: 'normal',
      color: Colors.BLUE24,
      textAlign: 'center',
      alignSelf: 'center',
    },
    cardImg: {
      height: 40,
      width: 65,
      ...margin(0, 0, 10, 0),
    },
    cardFullImg: {
      height: 40,
      width: 65,
      ...margin(0, 0, 10, 3),
    },
    cardImg1: {
      height: 40,
      width: 65,
       ...margin('3%', '2%', 0, 0),
    },
    cardImg1_1: {
      height: 40,
      width: 65,
    },
    cardShadow: {
      position: 'absolute',
      backgroundColor: Colors.SHADOW_BG_WHITE, //'#F9F9F9',
      width: '80%',
      left:'10%',
      top:-10,
      height: 38,
      opacity: 0.7,
      borderTopLeftRadius: 35,
      borderTopRightRadius: 35,
      borderWidth: 0,
      shadowColor: Colors.SHADOW_WHITE,
      shadowOffset: {
        width: 0,
        height: -2,
      },
      shadowOpacity: 0.5,
      shadowRadius: 5.5,
      elevation: 1,
    },
    cardFullShadow: {
      position: 'absolute',
      backgroundColor: Colors.SHADOW_BG_WHITE,
      width: '66%',
      left:'17%',
      top:-13,
      height: 60,
      opacity: 0.8,
      borderRadius: 40,
      borderWidth: 0,
      shadowColor: Colors.SHADOW_WHITE,
      shadowOffset: {
        width: 0,
        height: -2,
      },
      shadowOpacity: 0.5,
      shadowRadius: 5.5,
      elevation: 1,
    }
  });
};
export default createStyles;
