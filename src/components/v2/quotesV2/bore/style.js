import { StyleSheet } from 'react-native';
import { margin, padding } from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    headerLabelContainer: {
      backgroundColor: Colors.WHITE,
      paddingHorizontal: '2.5%',
      paddingVertical: '2.5%',
      borderBottomColor: '#bbd0f8',
      borderBottomWidth: 1,
      borderColor: Colors.CARD_BORDER
    },
    headerLabel: { fontSize: 16, color: Colors.V2_Text },
    text1: { fontSize: 14, fontWeight: '500', color: Colors.V2_Text },
    text2: { fontSize: 14, fontWeight: '400', color: Colors.V2_Text },
    dashedLine: {
      marginVertical: '2.5%',
      borderWidth: 0.5,
      borderColor: Colors.GRAY_LINE,
      borderStyle: 'dashed',
      width: '100%',
    },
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
    },
    signDigitalIcon: {
      height: 20,
      width: 20,
      marginRight: '2.5%',
    },
    signDigitalIcon2: {
      height: 30,
      width: 30,
      marginRight: '2.5%',
    },
    text3: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.GRAY1,
    },
    informationIcon: {
      height: 25,
      width: 25,
    },
    signDigitalButtonSuccess: {
      ...margin('2.5%'),
      ...padding('2.5%'),
      borderRadius: 10,
      borderWidth: 1,
      borderColor: Colors.GREEN,
      borderStyle: 'dashed',
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      width: '80%',
    },
    doneButtonContainer: {
      paddingHorizontal: '5%',
      paddingVertical: '2.5%',
      backgroundColor: Colors.GREEN,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: '2.5%',
    },
    buttonText: { color: 'white', fontSize: 14, fontWeight: '500' },
  });

}
export default createStyles;