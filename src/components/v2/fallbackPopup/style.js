import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    mainHeaderContainer: {
      backgroundColor: Colors.WHITE,
      borderColor: Colors.GRAY_LINE,
      borderWidth: 0.5,
      width: '95%',
      alignSelf: 'center',
      marginVertical: '50%',
      borderRadius:8
    },
    headerContainer: {
      width: '100%',
      backgroundColor: Colors.HEADERS_BLACK,
      padding: '2.5%',
      justifyContent: 'center',
      alignItems: 'center',
      borderTopLeftRadius:8,
      borderTopRightRadius:8
    },
    headerText: {
      color: Colors.V2_Text,
      fontSize: 16,
      textAlign: 'center',
      fontWeight: '500',
    },
    halfmodalMainSection: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    msgContainer: {
      width: '100%',
      padding: '2.5%',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    msgText: {color: Colors.V2_Text, fontSize: 15, textAlign: 'center'},
    continueButtonContainer: {
      width: '80%',
      backgroundColor: Colors.GRAY,
      padding: '2.5%',
      margin: '2.5%',
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      borderRadius:8
    },
    continueButtonText: {
      color: 'black',
      fontSize: 16,
      textAlign: 'center',
      fontWeight: '600',
    },
    imgbackground: {
      height: '100%',
      width: '100%',
    },
    buttonContainer: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-evenly',
    },
  });
};
export default createStyles;
