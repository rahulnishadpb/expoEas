import { StyleSheet } from 'react-native';
import getColors from '../../../../../../utilities/Color';


const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      backgroundColor: Colors.WHITE,
    },
    proposalContainer: {
      backgroundColor: Colors.WHITE,
    },
    backBtn: {
      flexDirection: 'row',
    }
  });
}
export default createStyles;
