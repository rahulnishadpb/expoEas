import getColors from '../../../../../utilities/Color';
import {
  generateboxBottomShadowStyle,
  margin,
  padding,
} from '../../../../../utilities/Style';
const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  optionCard: {
    width: '100%',
    backgroundColor: Colors.WHITE,
    borderRadius: 6,
    borderColor: Colors.GRAY,
    borderWidth: 1,
    ...margin(5, 0),
    ...padding(10, 10, 10, 10),
    flexDirection: 'row',
  },
  dropDownOptionCard: {
    width: '100%',
    backgroundColor: Colors.WHITE,
    borderRadius: 6,
    borderColor: Colors.GRAY,
    borderBottomWidth: 1,
    ...margin(1, 0),
    ...padding(10, 10, 10, 10),
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  optionCardText: {
    color:Colors.V2_Text,
    textAlign: 'left',
    fontSize: 14,
    width:'75%',
    fontWeight: '600',
    ...padding(0, 0, 0, 5),
  },
  optionCardText2: {
    color:Colors.V2_Text,
    textAlign: 'right',
    fontSize: 14,
    width:'15%',
    fontWeight: '600',
    ...padding(0, 0, 0, 5),
  },
  optionCardTextActive: {
    color:Colors.BLUE_D1,
    textAlign: 'left',
    fontSize: 14,
    width:'75%',
    fontWeight: '600',
    ...padding(0, 0, 0, 5),
  },
  optionCardText2Active: {
    color:Colors.BLUE_D1,
    textAlign: 'right',
    fontSize: 14,
    width:'15%',
    fontWeight: '600',
    ...padding(0, 0, 0, 5),
  },
  optionCardActive: {
    width: '100%',
    backgroundColor: Colors.WHITE,
    borderRadius: 6,
    borderColor: Colors.BLUE_D1,
    borderWidth: 1,
    ...margin(5, 0),
    ...padding(10, 10, 10, 10),
    flexDirection: 'row',
  },
  dropDownOptionCardActive: {
    width: '100%', 
    backgroundColor: Colors.WHITE,
    borderRadius: 6,
    borderColor: Colors.BLUE_D1,
    borderBottomWidth: 0.5,
    ...margin(1, 0),
    ...padding(10, 10, 10, 10),
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  countryFlagLogo: {
    width: 15,
    height: 15,
  },
  ...generateboxBottomShadowStyle(-2, 8, Colors.TALK_SHADOW, 0.05, 6, 5, Colors.TALK_SHADOW),
});
}
export default createStyles;