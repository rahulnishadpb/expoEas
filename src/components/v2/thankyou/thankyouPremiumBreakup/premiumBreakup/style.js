import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../../utilities/Style';
import getColors from '../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    cardContainer: {
      backgroundColor: Colors.BG_DARK,
      borderWidth: 1,
      borderRadius: 7,
      ...margin('2.5%', '2.5%', '0%', '2.5%'),
      ...padding('1.5%'),
      borderColor: Colors.CARD_BORDER,
    },
    flexSection: {
      flexDirection: 'row',
    },
    planNameSection: {
      ...margin('1.5%'),
    },
    planNameText: {
      color: Colors.BIKE_BLUE_TEXT1,
      fontWeight: 'bold',
    },
    referenceNoText: {
      fontSize: 11,
      fontWeight: '400',
      color: Colors.BIKE_BLUE_TEXT1,
    },
    limitValueSection: {
      ...margin('1.5%'),
    },
    limitsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      ...margin('1.5%', 0),
      ...padding('0.5%'),
    },
    limitContent: {
      justifyContent: 'center',
      ...margin('1.5%'),
    },
    limitWidth: {
      width: '40%',
    },
    text1: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.BIKE_BLUE_TEXT1,
    },
    text2: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.V2_Text,
    },
    additionalDiscountSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      ...margin('1.5%'),
      ...padding('0.5%'),
    },
    riderSection: {
      justifyContent: 'flex-start',
      alignContent: 'flex-start',
      backgroundColor: Colors.LIGHT_GRAY3,
      ...margin('2.5%'),
      ...padding('1.5%'),
      borderRadius: 5,
    },
    riderText: {
      fontSize: 11,
      textAlign: 'center',
      color: Colors.GRAY11,
    },
    flexRow: {
      flexDirection: 'row',
    },
    checkmarkContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      height: 12,
      width: 12,
      borderRadius: 100,
      borderWidth: 0.5,
      ...margin('1.5%'),
      borderColor: Colors.GRAY_LINE,
      backgroundColor: Colors.LIGHT_GREEN,
    },
    checkmark: {
      color: Colors.GRAY,
      fontSize: 10,
      textAlign: 'center',
      fontWeight: 'bold',
    },
    addonsListContainer: {
      ...margin('1.5%'),
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    addonsListText: {
      fontSize: 11,
      fontWeight: '500',
      width: '70%',
      color: 'black',
    },
    addonPremiumText: {
      color: Colors.GRAY11,
      fontSize: 11,
      textAlign: 'right',
      width: '25%',
    },
    totaladdonsPremium1: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      flexWrap: 'wrap',
      width: '100%',
      ...margin('1.8%'),
    },
    totaladdonsPremium2: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      ...margin('2.5%'),
      width: '92%',
      ...padding('0%', '0%', '1.5%', '2.1%'),
    },
    totaladdonsPremiumText1: {
      fontWeight: 'bold',
      fontSize: 12,
      color: Colors.BIKE_BLUE_TEXT1,
    },
    thankyouContainer: {
      backgroundColor: Colors.LIGHT_GREEN11,
      borderRadius: 5,
      ...padding('1.5%'),
      ...margin('1.5%'),
    },
    amountText: {
      fontSize: 13,
      fontWeight: '500',
      color: 'black',
    },
    amountText1: {
      fontSize: 13,
      fontWeight: '600',
      color: Colors.BIKE_BLUE_TEXT1,
      marginLeft: 4,
    },
    amountSection: {
      flexDirection: 'row',
      ...padding('1.5%'),
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    paidText1: {
      color: 'black',
      fonstSize: 12,
    },
    refundText: {
      color: 'black',
      fonstSize: 12,
      marginRight: 14,
    },
    refundRow: {
      flexDirection: 'row',
      ...margin('0%', '0%', '0%', '1.5%'),
      justifyContent: 'space-between',
    },
    aedSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      ...margin('1.5%'),
    },
    nameText: {
      fontSize: 12,
      fontWeight: 'bold',
      textAlign: 'center',
      color: Colors.V2_Text,
    },
    idsSection: {
      width: '100%',
      flexDirection: 'row',
    },
    idText: {
      fontSize: 12,
      color: Colors.V2_Text,
      fontWeight: 'bold',
      width: '70%',
      ...margin('1.5%'),
    },
    idText1: {
      fontSize: 12,
      color: Colors.V2_Text,
      fontWeight: 'bold',
      width: '20%',
      ...margin('1.5%'),
    },
    bgColor: {
      backgroundColor: Colors.LIGHT_GRAY4,
    },

    textSection: {
      ...margin('1.5%'),
      justifyContent: 'center',
      width: '70%',
    },
    sectiontext: {
      color: Colors.BIKE_BLUE_TEXT1,
      fontWeight: 'bold',
      fontSize: 14,
    },
    sectiontext1: {
      color: Colors.BIKE_BLUE_TEXT1,
      fontSize: 12,
      fontWeight: '500',
      ...margin('1.5%'),
    },
    policyPremiumSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      ...margin('1.5%'),
      ...padding('0.5%'),
    },
    riderBoldText: {
      fontSize: 12,
      fontWeight: '500',
      color: 'black',
    },
    riderDropDownSection: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
    },
    riderdropdown: {
      ...margin('0.5%'),
      alignItems: 'center',
      justifyContent: 'center',
    },
    informationIcon: {
      height: 12,
      width: 12,
      // marginLeft: 5,
    },
    detailsSection: {
      ...margin('1.5%'),
    },
    detailsText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.BLUE_D1,
    },
    imgbackground: {
      height: '100%',
      width: '100%',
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
      bottom: 5,
      right: 5,
      zIndex: 1,
    },
    memberdetailsContainer: {
      borderWidth: 0.5,
      backgroundColor: Colors.WHITE,
      borderColor: Colors.GRAY,
      borderRadius: 5,
      ...margin('1.5%'),
    },
    memberdetailsContainer1: {
      backgroundColor: Colors.BLUE_D1,
      borderColor: Colors.BLUE_D1,
      borderTopRightRadius: 5,
      borderTopLeftRadius: 5,
      width: '100%',
      borderWidth: 2,
    },
    memberCardSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      width: '100%',
      ...margin('2.5%'),
    },
    flexSection1: {
      flexDirection: 'row',
      alignItems: 'center',
      ...margin('2.5%'),
    },

    memberLengthSection: {
      backgroundColor: Colors.LIGHT_GRAY2,
      ...padding('2.5%'),
      ...margin('1.5%'),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 2,
    },
    memberText: {
      fontSize: 12,
      fontWeight: '400',
      textAlign: 'center',
      color: Colors.BLACK,
    },
    idsSection: {
      width: '100%',
      flexDirection: 'row',
    },
    idText: {
      fontSize: 12,
      color: Colors.V2_Text,
      fontWeight: 'bold',
      // width: '70%',
      ...margin('1.5%'),
    },
    greyline: {
      borderBottomWidth: 1,
      borderColor: Colors.BORDER2,
      ...margin('2.5%', 0),
      width: '95%',
    },
    basicVatSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      width: '100%',
      ...margin('1.5%'),
    },
    wrapText: {
      width: '30%',
    },
    basicVattext1: {
      fontSize: 12,
      color: Colors.V2_Text,
      fontWeight: 'bold',
    },
    basicVattext2: {
      fontSize: 12,
      color: Colors.GRAY15,
      fontWeight: '700',
      ...margin('1.5%'),
    },
    amountPayableBottomSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      ...margin('1.5%'),
      ...padding('2.5%'),
    },
    amountPayableText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    settlementSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      ...margin('2.5%'),
      ...padding('0.5%'),
    },
    paidlabelText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.V2_Text,
    },
    paidUnitText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: 'black',
      textAlign: 'right',
    },
    payableSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.YELLOW_SHADE,
      ...padding('1.5%'),
    },
    chevronImg: {
      height: 10,
      width: 10,
    },
    ...generateboxBottomShadowStyle(
      0,
      0,
      Colors.TALK_SHADOW,
      0.35,
      3,
      5,
      Colors.TALK_SHADOW,
    ),
    ...generateBoxTopShadowStyle(
      0,
      0,
      Colors.TALK_SHADOW,
      0.35,
      3,
      5,
      Colors.TALK_SHADOW,
    ),
  });
};
export default createStyles;
