import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../utilities/Color';


const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
   container: {
    flexDirection: 'row',
    marginTop: 30,
  },
  labelText: {
    marginTop: -11,
    marginBottom: 25,
    backgroundColor: Colors.WHITE,
    color: Colors.BLACK,
    fontWeight: '700',  // should be a string
    fontSize: 16,
    position:'relative',
  },
  });
};
export default createStyles;
