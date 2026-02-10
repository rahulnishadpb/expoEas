import getColors from '../../../../../utilities/Color';
import { StyleSheet } from 'react-native';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: '-70%',  
  },
  container2: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.BLUE1,
  },
});
}
export default createStyles;