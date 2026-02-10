import getColors from '../../../../utilities/Color';
import {margin} from '../../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  quetionMainContainer: {
    backgroundColor: Colors.WHITE,
    flex: 1,
  },
  currentlySelectedCardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  subTitleContainer: {
    width: '100%',
    ...margin('1.5%', 0),
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.V2_Text,
  },
  subTitle1: {
    width: '90%',

    ...margin('1.5%', 0),
    fontSize: 16,
    flexWrap: 'wrap',
    fontWeight: '500',
    color: Colors.V2_Text,
  },
  compoundContainer: {
    ...margin(0, 10),
    flexDirection: 'row',
  },
  compoundInput: {
    width: '50%',
  },
  NoncompoundInput: {
    ...margin(0, '5%', '3%', '5%'),
  },
  errorMsg: {
    fontSize: 14,
    alignSelf: 'center',
    color: Colors.RED,
  },
  errorContainer: {
    width: '90%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  currentlySelected: {
    width: 124,
    height: 17,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.BLUE1,
    marginHorizontal: 20,
  },
  errorMessage: {
    fontSize: 11,
    color: Colors.RED,
  },
  proceedButtonContainer: {
    width: '90%',
    alignSelf: 'center',
    marginBottom: 20,
    borderColor: Colors.GRAY,
    borderTopWidth: 1,
    backgroundColor: 'white',
  },
});
}
export default createStyles;