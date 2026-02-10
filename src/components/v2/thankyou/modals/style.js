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
    detailsContainer: {
      borderWidth: 0.5,
      backgroundColor: Colors.WHITE,
      borderColor: Colors.GRAY,
      borderRadius: 5,
      ...margin('1.5%'),
      ...padding('1.5%'),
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
      flex: 1,
      ...margin('1.5%'),
    },
    idText: {
      fontSize: 12,
      color:Colors.V2_Text
    },
    idText1: {
      color: Colors.GRAY,
      textAlign: 'center',
    },
    greyline: {
      borderBottomWidth: 1,
      borderColor: Colors.BORDER2,
      width: '100%',
      marginBottom: 8,
    },
    basicVatSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      ...margin('1.5%'),
    },
    basicSection: {
      width: '50%',
      marginBottom: 8,
    },
    enquirySection: {
      flex: 1,
      marginBottom: 8,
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
      color: Colors.CHECK_BLUE,
    },
    popupnameText: {
      fontSize: 12,
      fontWeight: 'bold',
      textAlign: 'center',
      color: Colors.V2_Text,
    },
    ...generateboxBottomShadowStyle(0, 0, '#a9c8ff', 0.35, 3, 5, '#a9c8ff'),
    ...generateBoxTopShadowStyle(0, 0, '#a9c8ff', 0.35, 3, 5, '#a9c8ff'),
  });
};
export default createStyles;
