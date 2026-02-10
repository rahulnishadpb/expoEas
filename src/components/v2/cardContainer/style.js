import {StyleSheet} from 'react-native';
import {generateBoxTopShadowStyle, margin, padding} from '../../../utilities/Style';

import getColors from '../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors()
  return StyleSheet.create({
  cardMainContainer: {
    ...margin('0%', '2%', '0%', '2%'),
  },
  cardSubContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    ...margin('2%', 0, 0, 0),
    justifyContent: 'flex-start',
    width: '100%',
  },
  sectionHeading: {
    width: '100%',
    ...margin('3%', 0, '6%', '2%')
  },
  sectionHeadingText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'left',
    color: Colors.V2_Text,
  },
  blueBar: {
    height: 2,
    width: '10%',
    ...margin('1%'),
    backgroundColor: Colors.BLUE_D1,
  },
  singleCard: {
    width: '25%', 
    //borderWidth:0.5,
    //borderColor:Colors.CARD_BORDER,
    //borderRadius:5
  },
  //...generateBoxTopShadowStyle(0, 0, 'white', 1, 20, 5, '#0052CC')
});
}
export default createStyles;
