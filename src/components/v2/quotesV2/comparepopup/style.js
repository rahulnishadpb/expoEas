import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
import {color} from 'react-native-reanimated';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: Colors.BACKDROP_DARK,
    },
    text1: {
      fontSize: 14,
      color: Colors.WHITE,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    comparePlanContainer: {
      ...padding('1%',0),
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    crossSection1: {
      fontSize: 18,
      textAlign: 'right',
      color: Colors.V2_Text,
    },
    comparePlanText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.V2_Text,
    },
    compareNowButton: {
      width: '95%',
      borderRadius: 7,
      ...margin('2.5%'),
      ...padding('2.5%'),
      backgroundColor: Colors.DARK_ORANGEBUTTON,
    },
    backdrop: {
      flex: 1,
      width: '100%',
      backgroundColor: Colors.BACKDROP_DARK,
      opacity: 0.9,
    },
    modalContainer: {
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 20,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      zIndex: 2,
    },
    ...generateboxBottomShadowStyle(
      -2,
      4,
      Colors.TALK_SHADOW,
      0.7,
      5,
      5,
      Colors.TALK_SHADOW,
    ),
    ...generateBoxTopShadowStyle(
      2,
      -4,
      Colors.TALK_SHADOW,
      0.7,
      5,
      5,
      Colors.TALK_SHADOW,
    ),
  });
};
export default createStyles;
