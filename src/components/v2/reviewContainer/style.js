import {StyleSheet} from 'react-native';
import {margin} from '../../../utilities/Style';

import getColors from '../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors()
  return StyleSheet.create({
  cardMainContainer: {
    flex: 1,
    ...margin(20, 0, 5, 0)
  },
  sectionHeading: {
    width: '100%',
  },
  raviewUsersTitle: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.V2_Text,
  },
  ratingContainer: {
    flexDirection: 'row', 
    gap: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 10
  },
  ratingSection:{
    flexDirection: 'row'
  },
  ratingCurrent: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    color: Colors.BLACK,
  },
  ratingTotal: {
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
    color: Colors.BLACK,
  },
  googleIcon: {
    height: 24,
    width: 24,
  },
  reviewCardContainer: {
    padding: 20,
    paddingTop:10,
    gap: 20, 
    flexDirection: 'row',
  }
});
}
export default createStyles;
