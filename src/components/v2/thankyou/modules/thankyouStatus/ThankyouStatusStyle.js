import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../../utilities/Style';
import getColors from '../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    thankyouContainer: {
      backgroundColor: Colors.LIGHT_GREEN11,
      borderRadius: 8,
      ...padding('0.5%'),
      ...margin('2.5%'),
    },
    flexSection: {
       justifyContent:'center',
      alignItems:'center',
    },
    flexSection1: {
      flexDirection: 'row',
      alignItems: 'center',
      ...margin('2.5%'),
    },
    checkmarkContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 34,
      width: 34,
      borderRadius: 100,
      borderWidth: 0.5,
      ...margin('3.5%'),
      borderColor: Colors.GRAY_LINE,
      backgroundColor: Colors.GREEN7,
    },
    checkmark: {
      color: 'white',
      fontSize: 22,
      textAlign: 'center',
      fontWeight: 'bold',
    },
    textSection: {
      ...margin('1.5%'),
      justifyContent: 'center',

    },
    sectiontext: {
      color: Colors.BLUE_TEXT1,
      fontWeight: 'bold',
      fontSize: 14,
      textAlign:'center'
    },
    sectiontext1: {
      color: Colors.BLUE_TEXT1,
      fontSize: 14,
       textAlign:'center',
      fontWeight: '500',
      ...margin('1.5%'),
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
