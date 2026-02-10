import { StyleSheet } from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import { generateboxBottomShadowStyle } from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
import { color } from 'react-native-reanimated';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    providerLogoContainer: {
      width: '35%',
      borderWidth: 0.5,
      borderColor: Colors.GRAY,
      backgroundColor: 'white',
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
    },

    providerImg: {
      height: 50,
      width: '95%',
    },
    checkboxContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkmarkContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 15,
      width: 15,
      borderRadius: 100,
      marginRight: 4,
      borderWidth: 1,
      borderColor: Colors.GRAY_LINE,
      backgroundColor: Colors.WHITE,
    },
    checkmark: {
      color: Colors.WHITE,
      fontSize: 12,
      textAlign: 'center',
      fontWeight: 'bold',
    },
    addcompareText: {
      color: Colors.BLUE_D1,
    },
    checkmarkText: { color: Colors.BLUE_D1, fontSize: 14 },

    text1: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.NAME_TEXT_V2
    },
    text2: {
      fontSize: 14,
      fontWeight: 'bold',
      color: Colors.V2_Text,
    },
    refText: {
      fontSize: 14,
      fontWeight: 'bold',

    },
    insurerCardContainerHealth: {
      backgroundColor: Colors.BG_DARK,
      borderColor: Colors.CARD_BORDER,
      borderWidth: 2,
      borderRadius: 7,
      ...margin('2.5%', '2.5%', '0%', '2.5%'),
      flexDirection: 'row',
      flexWrap: 'wrap',
      padding: '2%',
    },

    insurerTextContainer: {
      width: '60%',
      flexWrap: 'wrap',
      flexDirection: 'row',
    },

    insurerNameText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text,
    },

    valueamountContainerHealth: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '95%',
      marginHorizontal: '5%',
      ...margin('2%'),
      flexWrap: 'wrap',
    },

    networkListContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '95%',
      ...margin('2%', '2.5%'),
    },

    greyline1: {
      borderBottomWidth: 1.5,
      borderColor: Colors.GREY_LINE_BORDER,
      width: '100%',
    },

    premiumSection: {
      width: '40%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    premiumButton: {
      width: '100%',
      borderRadius: 5,
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      ...padding('5%', '2.5%'),
    },

    premiumValueText: {
      color: 'white',
      textAlign: 'center',
      fontSize: 12,
      fontWeight: 'bold',
    },
    copayCardContainer: {
      backgroundColor: '#fff7db',
      borderWidth: 1,
      borderRadius: 7,
      width: '95%',
      ...margin('2.5%'),
      ...padding('2.5%'),
      flexDirection: 'row',
      borderColor: '#fff7db',
    },
    container1: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    container2: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '95%',
      ...margin('5%', '2.5%'),
    },
    informationIcon: {
      height: 12,
      width: 12,
      // marginLeft: 5,
    },
    selectedCheckmark: {
      borderWidth: 1,
      borderColor: Colors.GREEN,
      backgroundColor: Colors.GREEN,
      justifyContent: 'center',
      alignItems: 'center',
    },
    subTpaBannerContainer: {
      backgroundColor: Colors.WHITE,
      padding: '1.5%',
      maxWidth: '55%',
      minWidth: '35%',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      borderColor: Colors.GRAY_LINE,
      borderWidth: 1,
      borderRadius: 5,
      flexDirection: 'row',
    },
    triangleContainer1: {
      height: 20,
      width: 20,
      backgroundColor: Colors.BG_DARK,
      transform: [{ rotate: '-45deg' }],
      position: 'relative',
      left: -10,
    },
    coverageText: {
      fontSize: 13,
      color: Colors.GREY
    },
    moreText: {
      color: Colors.BLUE_D1
    },
    offerText: {
      fontSize: 14, color: 'black'
    },
    memberText: {
      color: Colors.V2_Text, fontSize: 12
    },
    chevronImg: {
      height: 10,
      width: 10,
    },
    copayText: {
      fontSize: 12,
      color: Colors.V2_Text
    },
    featureText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.GREEN8,
    },
    subTpaBannerContainer1: {
      backgroundColor: Colors.BANNER_SHADE,
      padding: '1.5%',
      width: '45%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    networkListText: {
      fontSize: 14,
      color: Colors.BLUE_D1,
    },
    referralContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.STICK_SHADOW,
      width: '95%',
      borderRadius: 5,
      ...padding('2.5%'),
      ...margin('2.5%'),
    },
    coverTypeLableContainer: {
      backgroundColor: Colors.BANNER_SHADE,
      height: 25,
      position: 'absolute',
      right: 1,
      top: 1,
      borderTopRightRadius: 5,
      flexDirection: 'row',
      alignItems: 'center',
    },
    container3: {
      flexDirection: 'row',
      marginVertical: '2.5%',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '95%',
      marginHorizontal: '2.5%',
    },
    backdrop: {
      flex: 1,
      width: '100%',
      backgroundColor: Colors.BACKDROP_DARK,
      opacity: 0.9
    },
    modalContainer: {
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 20,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      zIndex: 2,
    },
    ...generateboxBottomShadowStyle(-2, 4, Colors.TALK_SHADOW, 0.7, 5, 5, Colors.TALK_SHADOW),
    ...generateBoxTopShadowStyle(2, -4, Colors.TALK_SHADOW, 0.7, 5, 5, Colors.TALK_SHADOW),
  });
}
export default createStyles;