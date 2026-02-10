import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../../../utilities/Style';
import getColors from '../../../../../utilities/Color';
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
    modalContainer: {
      height: '42%',
      ...margin('2.5%'),
      borderWidth: 1,
      borderRadius: 10,
      borderColor: Colors.BANNER_BORDER,
      backgroundColor: Colors.WHITE,
    },
    quesContainer: {
      ...padding('2.5%'),
      ...margin('2.5%'),
    },
    questionText: {
      fontSize: 16,
      fontWeight: '400',
      textAlign: 'center',
      color: Colors.V2_Text,
    },
    selectText: {
      textAlign: 'center',
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.V2_Text,
    },
    optionSection: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      ...margin('2.5%'),
      ...padding('2.5%'),
    },
    optionButton: {
      width: '48%',
      backgroundColor: Colors.WHITE,
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: 'center',
      marginBottom: 10,
      borderWidth: 1,
      borderColor: Colors.BORDER3,
    },
    optionButtonSelected: {
      backgroundColor: Colors.BLUE_D1, // blue shade
      borderColor: Colors.BLUE_D1,
    },
    optionText: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.V2_Text,
    },
    optionTextSelected: {
      color: 'white', // white text on blue
    },
    clickContainer: {
      backgroundColor: Colors.ADDON_ORANGEBUTTON,
      alignSelf: 'center',
      borderRadius: 7,
      width: '90%',
      ...margin('1.5%'),
      ...padding('3.5%'),
    },
    clickText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'white',
      textAlign: 'center',
    },
  });
};
export default createStyles;
