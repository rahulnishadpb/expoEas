import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    greylinev1: {
      backgroundColor: Colors.GRAY,
      height: 1,
      width: '95%',
      alignSelf: 'center',
    },
    backdrop: {
      flex: 1,
      width: '100%',
      backgroundColor: Colors.BACKDROP_DARK,
      opacity: 0.9,
    },
    ORTextContainer: {alignItems: 'center', marginVertical: '10%'},
    ORTextSubContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: Colors.GRAY,
      borderRadius: 50,
      borderWidth: 1,
      height: 30,
      width: 30,
      backgroundColor: Colors.WHITE,
      position: 'absolute',
      bottom: -15,
    },
    screen1: {
      flex: 1,
      backgroundColor: Colors.BACKDROP_DARK,
    },
    popupScreen: {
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
    selectedtext: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.V2_Text,
    },
    selectedFilterText: {
      fontSize: 17,
      fontWeight: '600',
      marginBottom: '5%',
      color: Colors.V2_Text,
    },
    valueText: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.V2_Text,
    },
    ORText: {
      color: Colors.V2_Text,
      fontSize: 13,
      fontWeight: '700',
    },
    recommededCarValueContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderColor: Colors.GRAY_LINE,
      borderWidth: 1,
      borderRadius: 5,
      backgroundColor: Colors.WHITE,
      ...padding('2.5%'),
      ...margin('2.5%', 0),
    },
    recommededCarValueContainer2: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderColor: Colors.GRAY_LINE,
      borderWidth: 1,
      borderRadius: 5,
      backgroundColor: Colors.WHITE,
      ...padding('2.5%'),
      ...margin('2.5%', 0),
    },
    recommededCarlabelText: {
      fontSize: 12,
      color: Colors.V2_Text,
      fontWeight: '500',
    },
    text1: {fontSize: 11, color: Colors.V2_Text, fontWeight: '500'},
    text2: {
      fontSize: 13,
      color: Colors.V2_Text,
      fontWeight: '400',
      textDecorationLine: 'underline',
    },
    idvText: {
      color: Colors.BLUE_D1,
      fontSize: 12,
    },
    myCarValueContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    chevronContainer: {
      padding: '0.5%',
      borderColor: Colors.V2_Text,
      borderWidth: 1,
      borderRadius: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    chooseCarValue: {
      width: '100%',
      backgroundColor: 'white',
      padding: '2.5%',
      borderRadius: 5,
      fontSize: 12,
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
    button: {
      backgroundColor: Colors.BLUE1,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
      ...padding('5%', '5%'),
    },
    buttonText: {
      fontSize: 15,
      color: Colors.WHITE,
      fontWeight: '600',
    },
    informationIcon: {
      height: 15,
      width: 15,
      marginLeft: '10%',
    },
    crossSection1: {
      fontSize: 18,
      position: 'absolute',
      right: -5,
      bottom: 40,
      textAlign: 'right',
      color: Colors.V2_Text,
    },
  });
};
export default createStyles;
