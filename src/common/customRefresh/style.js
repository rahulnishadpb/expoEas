import { StyleSheet} from 'react-native';
import getColors from '../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  text: {
    textAlign: 'center',
    marginVertical: 10,
    color: Colors.BLUE10,
    fontSize: 15,
  }
});
}
export default createStyles;