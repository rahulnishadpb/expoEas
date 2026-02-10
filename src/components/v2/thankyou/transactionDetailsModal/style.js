import {StyleSheet, Dimensions} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const {height, width} = Dimensions.get('screen');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  payButton: {
    textAlign: 'center',
    borderRadius: 3,
    borderWidth: 0.5,
    borderColor: Colors.BORDER2,
    backgroundColor: Colors.LIGHT_SEAGREEN,
    ...padding('3.5%'),
    fontSize: 11,
  },
  typeText: {
    color: Colors.GRAY19,
    fontWeight: 'bold',
  },
  subtitleText: {
    color: Colors.V2_Text,
    fontWeight: 'bold',
    ...margin('1.5%'),
  },
  subtitleText1: {
    color: Colors.V2_Text,
    fontWeight: 'bold',
    ...margin('0.5%'),
  },
  viewPolicyContainer: {
    flexDirection: 'row',
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: Colors.LIGHT_GRAY1,
    ...margin('1.5%'),
    ...padding('2.5%'),
  },
  greyline: {
    borderBottomWidth: 1,
    borderColor: Colors.BORDER2,
    ...margin('1.5%', 0),
    width: '100%',
  },
  transactionDetailsContainer: {
    ...margin('2.5%'),
  },
  installmentYearSection: {
    ...margin('1.5%', '1.5%', '0%', '1.5%'),
    ...padding('2.5%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 5,
  },
  installmentYearSectionBlue: {
    ...margin('1.5%', '1.5%', '0%', '1.5%'),
    ...padding('2.5%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 5,
    backgroundColor: Colors.BLUE_D1,
  },
  installYearText: {
    textAlign: 'left',
    fontWeight: 'bold',
    color: Colors.BLACK,
  },
  checkmarkContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 20,
    width: 20,
    borderRadius: 100,
    borderWidth: 2,
    ...margin('1.5%'),
    borderColor: Colors.V2_Text,
  },
  checkmark: {
    color: Colors.BLACK,
    fontSize: 14,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  installmentTableContainer: {
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.BORDER2,
    backgroundColor: Colors.BG_SHADE,
    ...margin('0%', '1.5%', '1.5%', '1.5%'),
    ...padding('2.5%'),
  },
  headingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3,
    borderWidth: 0.5,
    borderColor: Colors.BORDER2,
    flexWrap: 'wrap',
    ...padding(width * 0.025),
  },
  text1: {
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '500',
    color: Colors.V2_Text,
  },
  headingTitleText: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 12,
  },
  tableRowSection: {
    backgroundColor: Colors.WHITE,
    flexDirection: 'row',
  },
  paidText: {
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '500',
    color: Colors.V2_Text,
    ...margin('1.5%'),
  },
  bottomPremiumButton: {
    backgroundColor: Colors.ORANGE,
    ...padding('2.5%'),
    ...margin('1.5%', '1.5%', '1.5%', '1.5%'),
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '96%',
    bottom: 0,
  },
  bottomPremiumButtonText: {
    color: Colors.WHITE,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 12,
  },
  ...generateboxBottomShadowStyle(0, 0, '#a9c8ff', 0.35, 3, 5, '#a9c8ff'),
  ...generateBoxTopShadowStyle(0, 0, '#a9c8ff', 0.35, 3, 5, '#a9c8ff'),
});
}
export default createStyles;