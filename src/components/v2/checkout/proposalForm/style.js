import {Platform, StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      borderWidth: 0.5,
      borderColor: Colors.BLUE_D1,
      width: '95%',
      margin: '2.5%',
      padding: '2.5%',
      borderRadius: 10,
    },
    text1: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.GRAY19,
    },
    text2: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.V2_Text,
    },
    textContainer: {flexWrap: 'wrap', flexDirection: 'row', width: '100%'},
  });
};
export default createStyles;
