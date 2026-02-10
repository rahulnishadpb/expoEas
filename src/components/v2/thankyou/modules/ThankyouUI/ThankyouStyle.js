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
    headerSection: {
      flexDirection: 'row',
      ...margin('1.5%'),
    },
    chevronImg: {
      height: 8,
      width: 8,
      alignSelf: 'center',
    },
    headerText: {
      color: Colors.THANKYOU_LIGHTEST_BLUE,
      fontSize: 14,
      fontWeight: 'bold',
      ...margin('1.5%'),
    },
    screen: {
      flex: 1,
      backgroundColor: Colors.WHITE,
      ...padding('1.5%'),
    },
    thankyouContainer: {
      backgroundColor: Colors.LIGHT_GREEN11,
      borderRadius: 5,
      ...padding('1.5%'),
      ...margin('2.5%'),
    },
    checkmarkContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 34,
      width: 34,
      borderRadius: 100,
      borderWidth: 0.5,
      ...margin('3.5%'),
      borderColor: Colors.GRAY_LINE,
      backgroundColor: Colors.GREEN7,
    },
    checkmark: {
      color: 'white',
      fontSize: 22,
      textAlign: 'center',
      fontWeight: 'bold',
    },
    textSection: {
      ...margin('1.5%'),
      justifyContent: 'center',
      width: '70%',
    },
    sectiontext: {
      color: Colors.BLUE_TEXT1,
      fontWeight: 'bold',
      fontSize: 14,
    },
    sectiontext1: {
      color: Colors.BLUE_TEXT1,
      fontSize: 12,
      fontWeight: '500',
      ...margin('1.5%'),
    },
    cardContainer: {
      backgroundColor: Colors.WHITE,
      borderWidth: 1,
      borderRadius: 7,
      ...margin('2.5%', '2.5%', '0%', '2.5%'),
      ...padding('1.5%'),
      borderColor: Colors.BORDER1,
    },
    providerLogoContainer: {
      borderWidth: 0.5,
      borderColor: Colors.BORDER1,
      borderRadius: 5,
      ...padding('0.5%'),
      ...margin('1.5%'),
    },
    providerLogo: {
      height: 40,
      width: '90%',
      resizeMode: 'cover',
    },
    planNameSection: {
      ...margin('1.5%'),
    },
    planNameText: {
      color: Colors.BLUE_TEXT1,
      fontWeight: 'bold',
    },
    providerNameText: {
      fontSize: 13,
      fontWeight: '500',
      color: Colors.BLUE_DISABLED,
    },
    referenceSection: {
      ...margin('1.5%'),
    },
    referenceText: {
      fontSize: 12,
      color: Colors.GRAY_TEXT,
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
    text1: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.V2_Text,
    },
    text2: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      textAlign: 'right',
    },
    amountSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      ...padding('1.5%'),
      width: '100%',
    },
    aedSection: {
      width: '50%',
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
    },
    amountText: {
      fontSize: 13,
      fontWeight: '600',
      color: Colors.BLUE_TEXT1,
    },
    amountText1: {
      fontSize: 13,
      fontWeight: '600',
      color: Colors.BLUE_TEXT1,
      marginLeft: 4,
    },
    detailsSection: {
      ...margin('1.8%'),
      justifyContent: 'center',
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
      maxHeight: '56%',
      width: '94%',
      borderColor: Colors.GRAY,
      borderRadius: 7,
      borderWidth: 1,
      marginVertical: '40%',
      marginHorizontal: '3%',
      backgroundColor: Colors.LIGHT_GRAY4,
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
      ...padding('1.5%'),
    },
    nameText: {
      fontSize: 12,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    flexSection: {
      flexDirection: 'row',
    },
    flexSection1: {
      flexDirection: 'row',
      alignItems: 'center',
      ...margin('2.5%'),
    },
    memberLengthSection: {
      backgroundColor: Colors.BLUE22,
      ...padding('1.5%'),
      ...margin('0%', '0%', '0%', '1.5%'),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 2,
    },
    memberText: {
      fontSize: 10,
      fontWeight: '400',
      textAlign: 'center',
      color: Colors.BLACK,
    },
    idSection: {
      flexDirection: 'row',
      ...margin('1.5%'),
      alignItems: 'center',
      justifyContent: 'space-evenly',
    },
    idText: {
      fontSize: 12,
    },
    idText1: {
      color: Colors.GRAY,
      textAlign: 'center',
      //  ...margin('1.5%')
    },
    greyline: {
      borderBottomWidth: 1,
      borderColor: Colors.BORDER2,
      ...margin('2.5%', 0),
      width: '100%',
    },
    basicVatSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      width: '75%',
      ...margin('2.5%'),
    },
    basicSection: {
      width: '45%',
    },
    basicVattext1: {
      fontSize: 15,
      color: Colors.GRAY1,
      fontWeight: 'bold',
    },
    basicVattext2: {
      fontSize: 13,
      color: Colors.GRAY15,
      fontWeight: '700',
      ...margin('1.5%'),
    },
    row2: {
      ...margin('1.5%', '0%', '2.5%', '2.5%'),
    },
    amountPayableBottomSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      ...margin('1.5%'),
      ...padding('1.5%'),
    },
    amountPayableText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.BLUE_TEXT1,
    },
    viewPolicyContainer: {
      flexDirection: 'row',
      borderRadius: 5,
      alignItems: 'center',
      backgroundColor: Colors.BG_SHADE,
      ...margin('2.5%'),
      ...padding('2.5%'),
    },
    viewPolicySection: {
      width: '70%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    viewPolicyText: {
      color: Colors.THANKYOU_LIGHTEST_BLUE,
      textAlign: 'center',
      fontSize: 14,
      fontWeight: 'bold',
    },
    emailSection: {
      ...margin('2.5%'),
      ...padding('1.5%'),
    },
    emailText: {
      fontSize: 13,
      fontWeight: '500',
      color: Colors.V2_Text,
    },
    emailText1: {
      fontWeight: 'bold',
      color: Colors.BLUE_D1,
      ...margin('1.2%'),
    },
    talkToExpertSection: {
      alignItems: 'center',
      backgroundColor: Colors.BG_SHADE,
      borderRadius: 5,
      width: '20%',
      ...padding('2.5%'),
      ...margin('1.5%'),
    },
    talkToExpertText: {
      fontSize: 12,
      fontWeight: '500',
      lineHeight: 18,
      color: Colors.TEXT_VALUE,
    },
    talkToExpertText1: {
      color: Colors.THANKYOU_LIGHTEST_BLUE,
      textAlign: 'left',
      fontSize: 12,
      fontWeight: '600',
    },
    talkToExpertClick: {
      ...margin('1.5%'),
      flexDirection: 'row',
    },
    settlementSection: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      ...margin('1.5%', 0),
      ...padding('0.5%'),
    },
    paidUnitText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      textAlign: 'right',
    },
    paidlabelText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.V2_Text,
    },
    payableSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.YELLOW_SHADE,
      ...padding('1.5%'),
    },
    //banner UI
    bannerContainer: {
      borderWidth: 1,
      borderRadius: 7,
      ...margin('2.5%'),
      borderColor: Colors.CARD_BORDER,
      overflow: 'hidden',
    },

    img: {
      width: '100%',
      resizeMode: 'cover',
    },
    ...generateboxBottomShadowStyle(0, 0, '#a9c8ff', 0.35, 3, 5, '#a9c8ff'),
    ...generateBoxTopShadowStyle(0, 0, '#a9c8ff', 0.35, 3, 5, '#a9c8ff'),
  });
};
export default createStyles;
