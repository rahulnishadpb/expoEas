import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../../../utilities/Style';
import getColors from '../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    screen: {
      backgroundColor: Colors.BG_DARK,
      borderWidth: 1,
      borderRadius: 7,
      ...margin('2.5%'),
      ...padding('1.5%'),
      borderColor: Colors.CARD_BORDER,
    },
    ImageSection: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    text1: {
      fontSize: 14,
      fontWeight: 'bold',
      marginTop: 15,
      color: Colors.V2_Text,
    },
    nextStepsSection: {
      width: '100%',
    },
    textContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 30,
      marginTop: 10,
      width:'90%'
    },
    icons2: {
      width: 50,
      height: 40,
      position: 'absolute',
      top: '20%',
    },
    imageContainer: {
      position: 'relative',
    },
    text2: {
      fontSize: 14,
      fontWeight: 'bold',
      paddingLeft: 30,
      color: Colors.V2_Text,
    },
    blockListing: {
      paddingLeft: 50,
      paddingTop: 20,
      width: '90%',
    },
    blockLiFlex: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15,
    },
    textline: {
      fontSize: 14,
      color: Colors.V2_Text,
    },
    checkmarkContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 18,
      width: 18,
      borderRadius: 100,
      marginRight: 4,
      borderWidth: 1,
      borderColor: Colors.WHITE,
      backgroundColor: Colors.GREEN1,
    },
    checkmark: {
      color: 'white',
      fontSize: 14,
    },
    caseContainer: {
      borderRadius: 12,
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: Colors.BLUE_D1,
      ...margin('0%', '3.5%', '0%', '3.5%'),
      bottom: 0,
    },
    caseText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      marginLeft: 10,
      marginTop: 10,
    },
    editNumberSection: {
      flexDirection: 'row',
      ...margin('0%', '0%', '0%', '1.5%'),
    },
    getText:{
      marginTop:55,
      fontSize:14,
      fontWeight:'bold',
      color:Colors.V2_Text
    },
    thankYouMessage: {
      textSize: 10,
      color:Colors.V2_Text,
    },
    bottomContact: {
      flexDirection: 'row',
      borderWidth: 1,
      borderRadius: 10,
      borderColor: Colors.SEARCH_BORDER,
      ...padding('2.5%'),
      ...margin('2.5%'),
    },
    raiseaQueryContainer: {
      flexDirection:'row',
      width:'90%',
      borderWidth: 1,
      borderRadius: 8,
      borderColor: Colors.CARD_BORDER,
      ...padding('4.5%'),
      ...margin('2.5%'),
    },
    raiseaQueryText: {
   textAlign:'center',
   marginTop:3,
      fontSize: 12,
      color: Colors.V2_Text,
      fontWeight: '500',
    },
    descriptionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      ...padding('1.5%'),
      ...margin('1.5%')
    },
    iconImage: {
      width: 22,
      height: 22,
      marginRight: 8,
    },
  });
};
export default createStyles;
