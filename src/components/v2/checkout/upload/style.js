import { StyleSheet } from 'react-native';
import { margin, padding } from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    signDigitalButton: {
      marginHorizontal: '2.5%',
      paddingHorizontal: '5%',
      marginVertical: '2.5%',
      paddingVertical: '2.5%',
      borderWidth: 1,
      borderRadius: 10,
      borderColor: Colors.BLUE_D1,
      borderStyle: 'dashed',
      justifyContent: 'center',
      width: '95%',
      backgroundColor: Colors.WHITE,
    },
    signDigitalIcon: {
      height: 30,
      width: 30,
      marginRight: '2.5%',
    },
    text1: {
      fontSize: 14,
      fontWeight: '500',
      // color: Colors.GRAY1,
      color: Colors.V2_Text
    },
    text2: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.BLUE10,
    },
    uploadDocumentsContainer: {
      // backgroundColor: '#fcf4ec',
      backgroundColor: Colors.WHITE,
      padding: '2.5%',
      borderRadius: 10,
      maxHeight: 200,
    },
    uploadDocumentsBackgroundImg: { height: '100%', width: '100%' },

    halfmodalCloseSection: {
      ...margin('2.5%'),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '90%',
    },
    modalCloseSectionText: { fontSize: 24, fontWeight: 'bold', ...margin(10, 2.5) },
    halfmodalCloseSectionText: {
      fontSize: 17,
      fontWeight: '500',
      color: Colors.V2_Text,
    },

    halfmodalCloseSectionTextRecentSearchSection: {
      width: '70%',
      ...margin('2.5%'),
    },
    halfmodalMainSection: {
      maxHeight: '60%',
      width: '94%',
      borderColor: Colors.GRAY,
      borderRadius: 10,
      borderWidth: 1,
      marginVertical: '40%',
      marginHorizontal: '3%',
      backgroundColor: Colors.WHITE,
    },
    dividerSolid: {
      height: 2,
      width: '100%',
      backgroundColor: Colors.GRAY,
      marginVertical: '2.5%',
    },
    dividerDash: {
      borderWidth: 1,
      width: '100%',
      borderColor: Colors.GRAY_LINE,
      borderStyle: 'dashed',
      marginVertical: '2.5%',
      width: '100%',
    },

    discriptionText: {
      fontSize: 14,
      color: Colors.V2_Text,
      fontWeight: '500',
      margin: '2.5%',
    },
    text3: {
      color: Colors.V2_Text,
      fontWeight: '600',
      fontSize: 18,
      marginBottom: '2.5%',
    },
    text5: {
      color: Colors.V2_Text,
      fontWeight: '600',
      fontSize: 14,
      marginBottom: '2.5%',
    },
    text4: {
      color: 'red',
      fontWeight: '400',
      fontSize: 14,
    },
    uploadDocumentImgCardContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '2.5%',
    },
    container3: {
      width: '35%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    //

    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    button: {
      backgroundColor: Colors.BLUE_D1,
      padding: 10,
      borderRadius: 5,
    },
    buttonText: {
      color: 'white',
      fontWeight: 'bold',
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.WHITE,
    },
    modalContent: {
      backgroundColor: Colors.WHITE,
      padding: 20,
      borderRadius: 10,
      alignItems: 'center',
    },
    optionButton: {
      padding: 10,
      width: '100%',
      alignItems: 'center',
    },
    optionText: {
      fontSize: 18,
      color: Colors.V2_Text,
    },
    cancelButton: {
      padding: 10,
      width: '100%',
      alignItems: 'center',
      marginTop: 10,
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      borderRadius: 5,
    },
    cancelText: {
      fontSize: 18,
      color: 'white',
    },
    errMsg: {
      color: Colors.RED1,
      fontSize: 18,
      fontWeight: '400',
      textAlign: 'center',
    },
    buttonContainer: {
      width: '50%',
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      borderColor: Colors.BLUE10,
      backgroundColor: Colors.BLUE10,
      borderWidth: 1,
      borderRadius: 5,
      paddingVertical: '2.5%',
    },
    screenContainer: {
      backgroundColor: Colors.PROMO_SHADE,
      position: 'absolute',
      width: '50%',
      top: 0,
      left: '50%',
      zIndex: 1,
      borderRadius: 10,
    },
    optionText1: {
      color: 'white',
      fontSize: 16,
      fontWeight: '400'
    }
  });
}
export default createStyles;