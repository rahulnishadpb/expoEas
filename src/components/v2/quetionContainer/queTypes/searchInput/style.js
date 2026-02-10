import { StyleSheet } from 'react-native';
import getColors from '../../../../../utilities/Color';
import {margin, padding} from '../../../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  searchInputMainContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    borderColor: Colors.BLUE_D1,
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: Colors.WHITE,
    ...padding('4.5%', '2.5%'),
  },
  searchIcon: {
    height: 20,
    width: 20,
  },
  textTextSection: {
    width: '80%',
    fontSize: 18,
    fontWeight: 'normal',
    color: Colors.V2_Text,
    marginHorizontal: 5,
  },
  textTextAsPlaceholderSection: {
    width: '80%',
    marginHorizontal: 5,
  },
  searchInputSubContainer: {
    width: '20%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    flexDirection: 'row',
  },
});
}
export default createStyles;