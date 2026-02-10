import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    ImageSection: {
      justifyContent: 'center',
      alignItems: 'center',
      ...margin('2.5%'),
      ...padding('2.5%'),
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
    icons2: {
      width: 60,
      height: 70,
      position: 'absolute',
      top: '50%',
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
    getInSection: {
      ...margin('0%', '1.5%', '0 %', '1.5 %'),
    },
  });
};
export default createStyles;
