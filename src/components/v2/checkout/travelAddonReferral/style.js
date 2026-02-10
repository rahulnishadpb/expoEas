import {StyleSheet} from 'react-native';
import {
  generateboxBottomShadowStyle,
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    addonContainer: {
      backgroundColor: Colors.BG_DARK,
      borderWidth: 1,
      borderRadius: 7,
      width: '95%',
      ...padding('2%'),
      ...margin('2.5%'),
      borderColor: Colors.BORDER1,
    },
    recommendedText: {
      fontSize: 14,
      color: Colors.V2_Text,
      fontWeight: 'bold',
      ...margin('1.5%'),
    },
    getText: {
      fontSize: 12,
      color: Colors.V2_Text,
      ...margin('1.5%'),
    },
    textSection: {
      ...margin('2.5%'),
    },
    // addonList//
    referralListContainer: {
      ...padding('2.5%'),
      ...margin('0.5%'),
    },
    listContainer: {
      ...margin('1.5%'),
      ...padding('1.5%'),
      bottomBorderWidth: 1,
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
    providerLogoImg: {
      height: 30,
      width: 80,
      resizeMode: 'cover',
    },
    buttonText: {
      color: Colors.RED,
      fontSize: 12,
    },
    policyText: {
      color: Colors.BLUE_D1,
      fontSize: 12,
    },
    addButton: {
      color: Colors.RED,
      textAlign: 'center',
      fontSize: 16,
      ...padding('1.5%'),
    },
    aedbutton: {
      color: Colors.GREEN,
      alignItems: 'center',
      fontSize: 16,
      ...padding('1.5%'),
    },
    aedContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    aedButton: {
      fontSize: 14,
      fontWeight: 'bold',
      textAlign: 'center',
      color: Colors.GREEN,
      ...padding('2.5%'),
    },
    viewpolicywordingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: '2.5%',
    },
    viewpolicywordingtext: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.BLUE_D1,
    },
    insurerTextContainer: {
      maxWidth: '60%',
      justifyContent: 'center',
      marginLeft: 20,
    },
    insurerNameText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    buttonRowContainer: {
      flexDirection: 'row',
      width: '100%',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    inputNumber: {
      fontSize: 16,
      color: Colors.V2_Text,
    },
    textInputSection: {
      width: '60%',
      borderWidth: 1.5,
      borderRadius: 6,
      borderColor: Colors.SEARCH_BORDER,
      ...padding('1.5%'),
    },
    addonButtonBox: {
      borderColor: Colors.RED,

      borderRadius: 6,
      borderWidth: 1,
      ...padding('0.5%'),
      marginLeft: 20,
      alignItems: 'center',
    },
    addonButtonBox1: {
      borderColor: Colors.GREEN,

      borderRadius: 6,
      borderWidth: 1,
      ...padding('1.5%'),
      marginLeft: 20,
    },
    greyline: {
      borderBottomWidth: 1,
      borderColor: Colors.CARD_BORDER,
      ...margin('1.5%'),
      width: '100%',
    },
    chevronImg: {
      height: 10,
      width: 10,
      marginTop: 4,
      marginLeft: 3,
    },
    buttons: {
      marginLeft: 'auto',
      width: '35%',
    },
    imgBG: {
      backgroundColor: 'white',
      justifyContent: 'center',
      borderRadius: 4,
    },
    bannerContainer: {
      width: '85%',
      borderRadius: 7,
      backgroundColor: Colors.YELLOW_SHADE,
      alignItems: 'center',
      justifyContent: 'center',
      ...padding('1.5%'),
      ...margin('0.5%'),
    },
    bannerText: {
      fontSize: 14,
      color: Colors.DARK_ORANGEBUTTON,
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
  });
};
export default createStyles;
