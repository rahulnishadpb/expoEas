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
    transactionDetailsContainer: {
      flexDirection: 'row',
      borderRadius: 5,
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: Colors.BG_SHADE,
      ...margin('2.5%'),
      ...padding('2.5%'),
    },
    imgbackground: {
      height: '100%',
      width: '100%',
    },
    transactionDetailsText: {
      color: Colors.THANKYOU_LIGHTEST_BLUE,
      textAlign: 'center',
      fontSize: 14,
      fontWeight: '500',
    },
    chevronImg: {
      height: 10,
      width: 10,
    },
    halfmodalMainSection: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    halfmodalCloseIcon: {
      height: 30,
      width: 30,
      position: 'absolute',
      bottom: 5,
      right: 5,
      zIndex: 1,
    },
    ...generateboxBottomShadowStyle(
      0,
      0,
      Colors.TALK_SHADOW,
      0.35,
      3,
      5,
      Colors.TALK_SHADOW,
    ),
    ...generateBoxTopShadowStyle(
      0,
      0,
      Colors.TALK_SHADOW,
      0.35,
      3,
      5,
      Colors.TALK_SHADOW,
    ),
  });
};
export default createStyles;
