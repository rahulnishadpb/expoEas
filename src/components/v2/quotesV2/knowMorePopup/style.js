import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  certificateModalSection: {
    width: '94%',
    borderColor: Colors.GRAY,
    borderRadius: 7,
    borderWidth: 1,
    marginVertical: '35%',
    marginHorizontal: '3%',
    backgroundColor: 'white',
  },
  halfmodalCloseIcon: {
    height: 30,
    width: 30,
    position: 'absolute',
    bottom: 5,
    right: 0,
  },
  container: {
    ...margin('1.5%'),
    justifyContent: 'flex-start',
    alignItem: 'center',
  },
  text: {
    color: Colors.V2_Text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  greyline: {
    borderBottomWidth: 1,
    borderColor: Colors.CARD_BORDER,
    ...margin('2.5%', 0),
    width: '100%',
  },
  clickContainer: {
    backgroundColor: Colors.DARK_ORANGEBUTTON,
    alignSelf: 'center',
    borderRadius: 7,
    width: '40%',
    ...margin('1.5%'),
    ...padding('3.5%'),
  },
  clickText: {
    fontSize: 13,
    fontWeight: 'bold',
    color:'white',
    textAlign: 'center',
  },
  limitWidth: {
    width: '40%',
  },
  limitValueSection: {
    ...margin('1.5%'),
  },
  limitsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    ...margin('0.5%', 0),
    ...padding('0.5%'),
  },
  text1: {
    fontSize: 11,
    fontWeight: '400',
    color: Colors.V2_Text,
  },
  text2: {
    fontSize: 11,
    fontWeight: 'bold',
    color: Colors.V2_Text,
  },
  noteContainer: {
    ...padding('1.5%'),
    ...margin('1.5%'),
    flexDirection: 'row',
    alignItem: 'flex-start',
    width: '90%',
  },
  noteText: {
    fontSize: 9,
    color: Colors.GRAY2,
    marginLeft: 6,
  },
  ...generateboxBottomShadowStyle(-2, 4,Colors.TALK_SHADOW, 0.7, 5, 5,Colors.TALK_SHADOW),
  ...generateBoxTopShadowStyle(2, -4,Colors.TALK_SHADOW, 0.7, 5, 5,Colors.TALK_SHADOW),
});
}
export default createStyles;