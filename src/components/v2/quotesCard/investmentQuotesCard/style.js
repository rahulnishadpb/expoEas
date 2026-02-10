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
    investmentCardContainer: {
      backgroundColor: Colors.BG_DARK,
      borderWidth: 1,
      borderRadius: 7,
      ...margin('1.5%', '2.5%', '0%', '2.5%'),
      borderColor: Colors.CARD_BORDER,
    },
    providerLogoContainer: {
      borderWidth: 0.5,
      borderColor: Colors.GRAY,
      backgroundColor: 'white',
      borderRadius: 5,
      ...margin('1.5%'),
      ...padding('1.5%'),
    },
    providerImg: {
      height: 40,
      width: 100,
      resizeMode: 'cover',
    },
    providerName: {
      justifyContent: 'center',
      alignitems: 'center',
      ...margin('1.5%'),
    },
    offerDescriptionSection: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'flex-end',
    },
    offersDescriptionContainer: {
      borderBottomLeftRadius: 7,
      borderTopRightRadius: 7,
      backgroundColor: Colors.GREEN_LIGHT1,
      ...padding('1.5%'),
    },
    offersText: {
      fontSize: 10,
      fontWeight: 'bold',
      color: 'white',
    },
    insuranceCard1: {
      width: '100%',
      paddingHorizontal: '1.5%',
      marginVertical: '1.5%',
    },
    planNameSection: {
      width: '80%',
    },
    insuranceCardSection: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      alignSelf: 'center',
    },
    planNameText: {
      fontSize: 13,
      fontWeight: 'bold',
      color: Colors.V2_Text,
    },
    valueRowSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      ...margin('1.5%'),
    },
    valueText: {
      fontSize: 12,
      color: Colors.V2_Text,
    },
    valueText1: {
      color: Colors.BLUE_D1,
      fontWeight: 'bold',
      marginLeft: 4,
    },
    valueText2: {
      color: Colors.V2_Text,
      fontWeight: 'bold',
      marginRight: 6,
    },
    aedText: {
      fontSize: 12,
      marginLeft: 5,
      fontWeight: 'bold',
      color: Colors.BLUE_DR_20,
    },
    approxSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderRadius: 7,
      ...margin('1.5%'),
      ...padding('1.5%'),
      backgroundColor: Colors.SEAGREEN1,
      width: '60%',
    },
    gradient: {
      height: 2,
      left: 0,
      width: '100%',
    },
    yearSection: {
      borderBottomLeftRadius: 10,
      borderTopRightRadius: 10,
      alignSelf: 'flex-end',
      ...margin('1.5%'),
      ...padding('2.5%'),
      backgroundColor: Colors.YELLOW3,
      width: '100%',
    },
    approxText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.BLUE_D1,
      textAlign: 'center',
    },
    approxText1: {
      fontSize: 12,
      fontWeight: 'bold',
      color: 'black',
      textAlign: 'center',
    },
    buttonContainer: {
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      borderRadius: 7,
      width: '40%',
      ...margin('1.5%'),
      ...padding('2.5%'),
    },
    buttonText: {
      fontSize: 13,
      fontWeight: 'bold',
      color: 'white',
      textAlign: 'center',
    },
    illustractionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center',
    },
    approxSection1: {
      borderRadius: 7,
      ...margin('2.5%'),
      ...padding('1.5%'),
      backgroundColor: Colors.SEAGREEN1,
    },
    greyline: {
      borderBottomWidth: 1,
      borderColor: Colors.BORDER2,
      ...margin('1.5%', 0),
      width: '100%',
    },
    bottomContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderBottomLeftRadius: 7,
      borderBottomRightRadius: 7,
      backgroundColor: Colors.BLUE_DUSTY1,
      alignItems: 'center',
      width: '100%',
      ...padding('2.5%'),
    },
    bottomContainer1: {
      flexDirection: 'row',
      borderBottomLeftRadius: 7,
      borderBottomRightRadius: 7,
      backgroundColor: Colors.BLUE_DUSTY1,
      width: '100%',
      ...margin('2.5%', 0, 0, 0),
      ...padding('2.5%'),
    },
    bottomText: {
      fontSize: 11,
      fontWeight: '500',
      color: Colors.BLUE_D1,
    },
    informationIcon: {
      height: 12,
      width: 12,
    },
    tooltipSection: {
      alignItems: 'center',
      justifyContent: 'center',
      ...margin('1.5%', 0),
    },
    certificateModalSection: {
      width: '94%',
      borderColor: Colors.GRAY,
      borderRadius: 7,
      borderWidth: 1,
      marginVertical: '35%',
      marginHorizontal: '3%',
      backgroundColor: 'white',
    },
    halfmodalCloseIcon: {
      height: 30,
      width: 30,
      position: 'absolute',
      bottom: 5,
      right: 0,
    },
    gradientBackground: {
      width: '100%',
      borderRadius: 6,
      alignItems: 'center',
      ...padding('2.5%'),
      ...margin('1.5%'),
    },
    equiSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    rowSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    center: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    ...generateboxBottomShadowStyle(-2, 4, '#a9c8ff', 0.7, 5, 5, '#a9c8ff'),
    ...generateBoxTopShadowStyle(2, -4, '#a9c8ff', 0.7, 5, 5, '#a9c8ff'),
  });
};
export default createStyles;
