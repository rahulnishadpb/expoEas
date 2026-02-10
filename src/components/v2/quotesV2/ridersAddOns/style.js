import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    screen1: {
      flex: 1,
      backgroundColor: Colors.BACKDROP_DARK,
    },
    mainContainer: {
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      ...padding('5%'),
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
    container1: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerText: {
      fontSize: 15,
      fontWeight: '500',
      marginBottom: '2.5%',
      color: Colors.V2_Text,
    },
    checkboxCheckedCricular: {
      width: 24,
      height: 24,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: Colors.GREEN1,
      backgroundColor: Colors.GREEN1,
      marginRight: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxUncheckedCricular: {
      width: 24,
      height: 24,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: Colors.GRAY1,
      marginRight: 10,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.WHITE,
    },
    checkmark: {
      color: 'white',
      fontSize: 14,
      fontWeight: 'bold',
    },
    backdrop: {
      flex: 1,
      width: '100%',
      backgroundColor: Colors.BACKDROP_DARK,
      opacity: 0.9,
    },
    chevronContainer: {
      height: 17,
      width: 17,
      backgroundColor: Colors.GRAY,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    chevronText: {
      fontSize: 17,
      fontWeight: '900',
      lineHeight: 17,
      position: 'relative',
      bottom: 3,
    },
    coverContainer: {
      ...padding('2.5%'),
      borderBottomWidth: 1,
      borderBottomColor: Colors.BORDER1,
      marginVertical: '2.5%',
    },
    coverText: {fontSize: 12, fontWeight: '500', color: Colors.V2_Text},
    coverText2: {fontSize: 13, fontWeight: '500', color: Colors.V2_Text},
    buttonText: {
      fontSize: 14,
      color: 'white',
      fontWeight: '600',
    },
    button: {
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
      ...padding('2.5%', '5%'),
      ...margin('2.5%', 0),
    },
    crossSection: {
      textAlign: 'right',
      fontSize: 14,
      color: Colors.V2_Text,
    },
    informationIcon: {
      height: 12,
      width: 12,
      ...margin('0%', '0%', '0%', '5%'),
    },
    singleRiderContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      ...margin('2.5%'),
      justifyContent: 'space-between',
      width: '95%',
    },
  });
};
export default createStyles;
