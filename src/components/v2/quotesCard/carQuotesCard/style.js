import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    insurerCardContainerCar: {
      backgroundColor: Colors.BG_DARK,
      borderWidth: 1,
      borderRadius: 7,
      ...margin('2.5%', '2.5%', '0%', '2.5%'),
      borderColor: Colors.CARD_BORDER,
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    iconImg: {
      height: 10,
      width: 10,
    },
    offerDescriptionSection: {
      flexDirection: 'row',
      borderTopRightRadius: 7,
      backgroundColor: Colors.BANNER_SHADE,
      justifyContent: 'flex-end',
    },
    offersDescriptiontext: {
      fontSize: 9,
      fontWeight: '500',
      color: Colors.GREEN_1,
      padding: '1.0%',
    },
    badgeRatingContainer: {
      flexDirection: 'row',
      ...margin('1.5%', '0%', '0%', '1.5%'),
      ...padding('0.5%'),
    },
    ratingSection: {
      backgroundColor: Colors.YELLOW_SHADE,
      ...padding('1.5%'),
      ...margin('1.5%'),
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    starText: {
      color: Colors.YELLOW1,
      fontSize: 12,
    },
    ratingText: {
      textAlign: 'center',
      color: 'green',
      fontSize: 12,
      fontWeight: '500',
    },
    badgeSection: {
      flexDirection: 'row',
      width: '50%',
      borderRadius: 7,
      justifyContent: 'flex-start',
      backgroundColor: Colors.BANNER_SHADE,
      alignItems: 'center',
      ...padding('1.5%'),
      ...margin('1.5%'),
    },
    badgeText: {
      fontSize: 12,
      textAlign: 'center',
      color: Colors.GREEN_1,
    },
    carInsuranceCard1: {
      width: '100%',
      paddingHorizontal: '2.5%',
      marginVertical: '2.5%',
    },
    insuranceCardSection: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      alignSelf: 'center',
    },
    providerLogoContainer: {
      width: '30%',
      borderWidth: 0.5,
      borderColor: Colors.GRAY,
      backgroundColor: 'white',
      borderRadius: 5,
      ...margin('1.5%'),
      ...padding('0.5%'),
    },
    providerImg: {
      height: 50,
      width: 100,
      resizeMode: 'cover',
    },
    planNameContainer: {
      width: '60%',
      marginLeft: 10,
    },
    planNameText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.BLACK6,
    },
    limitValueAmountContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      flexWrap: 'wrap',
      ...margin('1.5%', 0),
    },
    limitValueAmountContainer1: {
      flexDirection: 'row',
    },
    text1: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.TEXT_VALUE,
    },
    text2: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.V2_Text,
    },
    providerLogoImg: {
      height: 40,
      width: '90%',
      resizeMode: 'cover',
    },
    splitPremiumContainer: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      ...margin('2.5%', '0%', '0%', '0%'),
    },
    splitSection: {
      alignItems: 'center',
      flexDirection: 'row',
      width: '40%',
      lineHeight: 14,
    },
    splitText: {
      fontSize: 10,
      color: Colors.GRAY6,
      fontWeight: '500',
    },
    splitText1: {
      fontSize: 11,
      color: Colors.GRAY6,
      fontWeight: 'bold',
    },
    informationIcon: {
      height: 12,
      width: 12,
    },
    premiumSection: {
      width: '40%',
      borderRadius: 5,
      backgroundColor: Colors.ORANGE,
      ...padding('2.5%'),
    },
    premiumSection2: {
      width: '85%',
      borderRadius: 5,
      borderWidth: 0.5,
      borderColor: Colors.GRAY_LINE,
      backgroundColor: Colors.WHITE,
      ...padding('5%', '2.5%'),
    },
    premiumValueText: {
      color: 'white',
      textAlign: 'center',
      fontSize: 12,
      fontWeight: 'bold',
    },
    premiumValueText2: {
      color: Colors.V2_Text,
      textAlign: 'center',
      fontSize: 12,
      fontWeight: 'bold',
    },
    greyline: {
      borderBottomWidth: 1,
      borderColor: Colors.BORDER2,
      ...margin('2.5%', 0),
      width: '100%',
    },
    addonSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: '2.5%',
      width: '95%',
    },
    addonText: {
      fontWeight: '600',
      fontSize: 14,
      color: Colors.V2_Text,
    },
    includingOptionalSection: {
      flexDirection: 'row',
      alignItems: 'center',
      // width: '85%',
    },
    includingOptionalText: {
      color: Colors.BLUE_D1,
      fontSize: 14,
    },
    bottomContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      ...margin('2.5%', 0, 0, 0),
      ...padding('2.5%'),
    },
    bottomRowSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    planDetailsText: {
      fontSize: 14,
      color: Colors.BLUE_D1,
    },
    bookmarkImg: {
      height: 10,
      width: 10,
    },
    bookmarkImg1: {
      height: 20,
      width: 20,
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
    selectedCheckmark: {
      borderColor: Colors.GREEN,
      backgroundColor: Colors.GREEN,
    },
    checkmark: {
      color: 'white',
      fontSize: 12,
      textAlign: 'center',
      fontWeight: 'bold',
    },
    checkmarkText: {color: Colors.BLUE_D1},
    label: {
      margin: 8,
    },
    shortlistCircleSection: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 18,
      width: 18,
      borderRadius: 100,
      marginRight: 2,
      backgroundColor: Colors.SHORT_LIST_ICON,
    },
    shortlistText: {
      color: Colors.BLUE_D1,
      ...margin('0%', '0%', '0%', '1.5%'),
    },
    bottomFeatureSection: {
      backgroundColor: Colors.YELLOW_SHADE,
      ...padding('2.5%'),
      width: '100%',
      flexDirection: 'row',
      borderBottomLeftRadius: 5,
      borderBottomRightRadius: 5,
    },
    featureText: {
      fontSize: 12,
      fontWeight: 'bold',
      ...margin('0%', '0%', '0%', '1.5%'),
    },
    featureText1: {
      fontSize: 12,
      color: 'black',
      ...margin('0%', '0%', '0%', '1.5%'),
    },
    moreSection: {
      alignItems: 'flex-end',
      ...margin('0%', '0%', '0%', '2.5%'),
    },
    moreText: {
      fontSize: 11,
      color: Colors.BLUE_D1,
      fontWeight: 'bold',
    },
    bottomOfferSection: {
      backgroundColor: Colors.LIGHT_SEAGREEN,
      ...padding('2.5%'),
      width: '100%',
      flexDirection: 'row',
      borderBottomLeftRadius: 5,
      borderBottomRightRadius: 5,
    },
    toolTipSection: {
      width: '5%',
      ...margin('0%', '0%', '0%', '2.5%'),
    },
    priceOnRequestButtonContainer: {
      flexDirection: 'row',
      width: '40%',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    inclusionContainer2: {
      width: '40%',
    },
    deletedOffSection: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      ...margin('0%', '0%', '2.5%'),
    },
    deletedTextStyle: {
      fontSize: 11,
      textDecorationLine: 'line-through', // This adds the strikethrough style
      color: Colors.GRAY_TEXT, // You can customize the color as needed
    },
    text35Off: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.GREEN,
      marginLeft: '5%', // You can customize the color as needed
    },
    premiumContainer1: {
      width: '100%',
      borderRadius: 5,
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      ...padding('5%'),
    },
    garageListContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: '2.5%',
    },
    ...generateboxBottomShadowStyle(
      -2,
      4,
      Colors.TALK_SHADOW,
      0.7,
      5,
      5,
      Colors.TALK_SHADOW,
    ),
    ...generateBoxTopShadowStyle(
      2,
      -4,
      Colors.TALK_SHADOW,
      0.7,
      5,
      5,
      Colors.TALK_SHADOW,
    ),

    // carbanner
    bannerContainer: {
      height: 200,
      borderWidth: 1,
      borderRadius: 10,
      borderColor: Colors.BANNER_BORDER,
      backgroundColor: Colors.BANNER_BG,
      ...margin('2.5%'),
    },
    bannerContainer1: {
      height: '40%',
      ...margin('2.5%'),
      borderWidth: 1,
      borderRadius: 10,
      borderColor: Colors.BANNER_BORDER,
      backgroundColor: Colors.BANNER_BG,
    },
    img: {
      height: 60,
      width: 100,
      resizeMode: 'cover',
    },
    newText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: 'white',
    },
    textbold: {
      fontSize: 16,
      fontWeight: 'bold',
      color: 'black',
    },
    textbold1: {
      fontSize: 16,
      fontWeight: 'bold',
      marginTop: 5,
      marginRight: 5,
      color: 'black',
    },
    textSection: {
      alignItems: 'center',
      ...margin('2.5%'),
      flexWrap: 'wrap',
    },
    textGet: {
      textAlign: 'left',
      fontSize: 14,
      color: 'black',
      fontWeight: 'bold',
    },
    container: {
      flex: 1,
      marginTop: 20,
      ...padding('2.5%'),
    },
    img1: {
      width: 100,
      height: 60,
      resizeMode: 'contain',
      position: 'absolute',
      top: -28,
      right: 0,
      margin: 10,
    },
    bottomContainer1: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      borderWidth: 1,
      borderRadius: 7,
      borderColor: Colors.BOTTOM_BORDER,
      width: '50%',
      ...padding('2.5%'),
      ...margin('3.5%'),
      marginLeft: 90,
    },
    bottomText: {
      fontSize: 12,
      color: Colors.BOTTOM_BORDER,
    },
    chevronImg: {
      height: 9,
      width: 9,
      marginTop: 6,
      marginBottom: 5,
      alignSelf: 'center',
    },
    halfmodalMainSection: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    halfmodalCloseIcon: {
      height: 30,
      width: 30,
      position: 'absolute',
      bottom: 6,
      right: 6,
      zIndex: 1,
    },
    carText: {
      fontSize: 16,
      fontWeight: '400',
      color: 'black',
      marginLeft: 8,
    },
    textRowSection: {
      flexDirection: 'row',
      ...margin('1.5%'),
    },
    imgCircle: {
      height: 8,
      width: 8,
      marginTop: 5,
    },
    driveText: {
      fontSize: 14,
      fontWeight: 'bold',
    },
    bottomRow: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    newlyTextSection: {
      width: '100%',
      position: 'relative',
      bottom: 20,
      left: 10,
    },
    newlySection: {
      position: 'absolute',
      top: -4,
      left: 10,
      zIndex: 1,
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'flex-end', // Align modal to bottom
      backgroundColor: 'rgba(0,0,0,0.5)', // Dim background
    },
    overlay: {
      flex: 1, // Covers full screen to handle clicks outside modal
    },
    modalContent: {
      height: '40%', // 40% of screen height
      backgroundColor: 'red',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 16,
    },
  });
};
export default createStyles;
