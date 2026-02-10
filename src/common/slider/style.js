import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../utilities/Style';

import {StyleSheet} from 'react-native';
import {generateboxBottomShadowStyle} from '../../utilities/Style';
import getColors from '../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    sliderContainer: {
      justifyContent: 'space-between',
    },
    firstRowSection: {
      display: 'flex',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      ...margin('0.5%'),
      ...padding('0.5%'),
    },
    unitText: {
      fontSize: 12,
      color: Colors.V2_Text,
    },
    unitText11: {
      color: Colors.V2_Text,
      fontSize: 10,
      fontWeight: '500',
    },
    signText: {
      fontWeight: 'bold',
      fontSize: 15,
      color: Colors.V2_Text,
    },
    minText: {
      color: Colors.V2_Text,
      fontSize: 12,
    },
    perText: {
      color: Colors.V2_Text,
      fontSize: 10,
      fontWeight: '500',
    },
    labelText: {
      color: Colors.V2_Text,
      fontWeight: '500',
    },
    unitContainer: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    rowText: {
      textAlign: 'center',
      fontSize: 14,
      color: Colors.BLUE8,
    },
    textInputContainer: {
      height: 40,
      width: '20%',
      borderWidth: 0.5,
      borderRadius: 4,
      alignItems: 'center',
      justifyContent: 'center',
      borderColor: Colors.GRAY,
    },
    textInput: {color: Colors.V2_Text},
    sliderSection: {
      ...margin('1.5%'),
      alignItems: 'center',
      justifyContent: 'center',
    },
    signSection: {
      borderWidth: 1,
      borderRadius: 2,
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.WHITE,
      borderColor: Colors.GRAY,
    },
    investedText: {
      fontSize: 12,
      textAlign: 'right',
      color: Colors.RED3,
      ...margin('1.5%'),
    },
    investedBannerText: {
      fontSize: 11,
      color: 'black',
    },
    investedBannerContainer: {
      borderRadius: 5,
      width: '70%',
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignSelf: 'flex-start',
      backgroundColor: Colors.SEAGREEN1,
      ...margin('2.5%'),
      ...padding('2.5%'),
    },
    container: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    ...generateboxBottomShadowStyle(-2, 4, '#a9c8ff', 0.7, 5, 5, '#a9c8ff'),
    ...generateBoxTopShadowStyle(2, -4, '#a9c8ff', 0.7, 5, 5, '#a9c8ff'),
  });
};
export default createStyles;
