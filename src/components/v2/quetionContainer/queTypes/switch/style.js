import getColors from '../../../../../utilities/Color';
import {margin} from '../../../../../utilities/Style';
import { StyleSheet } from 'react-native';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    ...margin(5, 0, 0, 0),
  },
  section: {
    flexDirection: 'row',
    alignItems:'center'
  },
  secImg: {
    width: 25,
    height: 25,
    ...margin(3,5)
  },
  text3: {
    width: '100%',
    fontSize: 15,
    fontWeight: '400',
    color: Colors.V2_Text,
    ...margin(5)
  },
  textNumber: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.V2_Text,
    alignItems: 'center',
    textAlign: 'left',
    ...margin(0, 0, 0, '5%'),
  },
  textEditButton: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.BLUE_D1,
    alignItems: 'center',
    textAlign: 'left',
    ...margin(0, 0, 0, 5),
  },
});
}
export default createStyles;