import getColors from '../../../../utilities/Color';
import {margin, padding} from '../../../../utilities/Style';
const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  QuickSuggestions: {
    fontSize: 13,
    fontw: '500',
    color: Colors.V2_Text,
  },
  QuickSuggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    ...margin('5%', '5%', '2.5%'),
  },
  QuickSuggestionsContainer2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    ...margin(0, '5%', '20%', '5%'),
  },
  QuickSuggestionsCard: {
    ...margin(0, '2%', 0, 0),
  },
  QuickSuggestionsContainer2Half: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '95%',
    ...margin(0, '2.5%', '20%'),
  },
  QuickSuggestionsCardHalf: {
    width: '45%',
  },
  QuickSuggestionsContainer2Full: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    ...margin(0, '2.5%', '20%', '2.5%'),
  },
  QuickSuggestionsCardFull: {
    width: '95%',
  },
  blueLine: {
    width: 20,
    height: 2,
    backgroundColor: Colors.BLUE_D1,
  },
  blueLineContainer: {
    paddingTop: 2,
    ...margin(0, '1%'),
  },
  showMoreFull: {
    alignSelf: 'center',
  },
  showMore: {
    position: 'absolute',
    alignSelf: 'center',
    top: '100%',
  },
  showMoreText:{
    fontSize: 16,
    fontWeight: '500',
    color: Colors.BLUE_D1,
  },
});
}
export default createStyles;