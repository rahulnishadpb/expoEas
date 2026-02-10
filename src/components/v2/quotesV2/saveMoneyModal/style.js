import {Dimensions, StyleSheet} from 'react-native';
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
    container: {
      ...padding('1.5%'),
      ...margin('1.5%'),
    },
    text: {
      fontSize: 12,
      textAlign: 'center',
      color: Colors.V2_Text,
      fontWeight: 'bold',
      marginTop: 5,
    },
    text1: {
      fontSize: 10,
      fontWeight: 'bold',
      textAlign: 'center',
      color: Colors.V2_Text,
      ...margin('1.5%'),
    },
    detailContainer: {
      borderRadius: 6,
      justifyContent: 'center',
      alignItem: 'center',
      backgroundColor: Colors.LIGHT_SEAGREEN,
      ...padding('2.5%'),
      ...margin('2.5%'),
    },
    detailText: {
      textAlign: 'center',
      color: 'black',
      fontWeight: '500',
      fontSize: 14,
    },
    saveUptoSection: {
      borderWidth: 0.5,
      borderRadius: 6,
      borderColor: Colors.GRAY9,
      width: '80%',
    },
    saveUptoSection1: {
      borderWidth: 0.5,
      borderRadius: 6,
      borderColor: Colors.BLUE_D1,
      width: '80%',
    },
    buttonContainer: {
      backgroundColor: Colors.DARK_ORANGEBUTTON,
      borderRadius: 7,
      alignItem: 'center',
      width: '40%',
      ...margin('1.5%'),
      ...padding('3.5%'),
    },
    buttonText: {
      fontSize: 13,
      fontWeight: 'bold',
      color: 'white',
      textAlign: 'center',
    },
    deactiveContainer: {
      backgroundColor: Colors.GRAY9,
      borderTopLeftRadius: 6,
      borderTopRightRadius: 6,
      justifyContent: 'center',
      alignItem: 'center',
      flexDirection: 'row',
      ...padding('2.5%'),
    },
    activeText: {
      textAlign: 'center',
      fontWeight: 'bold',
      color: Colors.WHITE,
      fontSize: 12,
    },
    checkedText: {
      textAlign: 'center',
      color: 'white',
      fontSize: 8,
      fontWeight: 'bold',
    },
    rateText: {
      color: Colors.WHITE,
      position: 'relative',
      zIndex: 2,
      fontWeight: 'bold',
      fontSize: 12,
      textAlign: 'center',
    },
    activeContainer: {
      backgroundColor: Colors.BLUE_D1,
      borderTopLeftRadius: 6,
      borderTopRightRadius: 6,
      justifyContent: 'center',
      alignItem: 'center',
      flexDirection: 'row',
      ...padding('2.5%'),
    },
    container2: {
      alignItems: 'center',
      ...padding('1.5%'),
      ...margin('1.5%'),
    },
    checkmarkContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 15,
      width: 15,
      borderRadius: 100,
      marginRight: 8,
      borderWidth: 1,
      borderColor: Colors.BLACK,
      backgroundColor: Colors.GRAY9,
    },
    checkmarkContainer1: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 15,
      width: 15,
      borderRadius: 100,
      marginRight: 8,
      borderWidth: 1,
      borderColor: 'white',
      backgroundColor: Colors.BLUE_D1,
    },
    img: {
      alignItems: 'center',
      ...margin('2.5%'),
      ...padding('10%'),
    },
    imgRateText: {
      position: 'absolute',
      bottom: 35,
      textAlign: 'center',
      fontSize: 12,
      fontWeight: 'bold',
    },
    imgRateText1: {
      position: 'absolute',
      bottom: 35,
      textAlign: 'center',
      color: 'white',
      fontSize: 12,
      fontWeight: 'bold',
    },
    yrsText: {
      textAlign: 'center',
      fontWeight: 'bold',
      fontSize: 12,
    },
    optionsContainer: {
      flexDirection: 'row',
      paddingHorizontal: 20,
      flexWrap: 'wrap',
      alignItem: 'center',
    },
    optionItem: {
      flex: 1,
      minWidth: '45%',
      maxWidth: '48%',
      alignItems: 'center',
      marginBottom: 10,
    },
    buttonWrapper: {
      alignItems: 'center',
    },
    buttonDisabled: {
      opacity: 0.6,
    },
    smallMsg: {
      marginTop: 8,
      fontSize: 12,
      color: 'red',
      textAlign: 'center',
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
