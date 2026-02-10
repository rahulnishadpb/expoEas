
import getColors from '../../../../../utilities/Color';
import {
  generateboxBottomShadowStyle,
  margin,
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
      // ...margin(5, 0),
      // ...padding(10, 10, 10, 10),
      marginVertical: 8,
      paddingVertical: 12,
      flexDirection: 'row',
      alignItems: 'center',
    },
    optionCardText: {
      textAlign: 'center',
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginHorizontal: 5,
    },
    optionCardTextActive: {
      textAlign: 'center',
      color: Colors.BLUE_D1,
      fontSize: 14,
      fontWeight: '600',
      marginHorizontal: 5,
    },
    optionCardTextCentered: {
      textAlign: 'center',
      color: Colors.V2_Text,
      fontSize: 14,
      fontWeight: '600',
      marginHorizontal: 5,
      paddingVertical: 5,
      flex: 1,
    },
    optionCardTextActiveCentered: {
      textAlign: 'center',
      color: Colors.BLUE_D1,
      fontSize: 14,
      fontWeight: '600',
      marginHorizontal: 5,
      paddingVertical: 5,
      flex: 1,
    },
    optionCardActive: {
      width: '100%',
      backgroundColor: Colors.WHITE,
      borderRadius: 6,
      borderColor: Colors.BLUE_D1,
      borderWidth: 1,
      // ...margin(5, 0),
      // ...padding(10, 10),
      marginVertical: 8,
      paddingVertical: 12,
      // ...margin(5, 0),
      flexDirection: 'row',
      alignItems: 'center',
    },
    dropDownOptionCard: {
      width: '100%',

      backgroundColor: Colors.WHITE,
      borderRadius: 6,
      borderColor: Colors.GRAY,
      borderWidth: 1,
      // ...margin(5, 0),
      // ...padding(15, 10),
      marginVertical: 8,
      paddingVertical: 16,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    dropDownOptionCardActive: {
      width: '100%',
      backgroundColor: Colors.WHITE,
      borderRadius: 6,
      borderColor: Colors.BLUE_D1,
      borderWidth: 1,
      // ...margin(5, 0),
      // ...padding(15, 10),
      marginVertical: 8,
      paddingVertical: 16,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    countryFlagLogo: {
      width: 30,
      height: 15,
      ...margin(0, 5),
    },
    ...generateboxBottomShadowStyle(-2, 8,Colors.TALK_SHADOW, 0.05, 6, 5,Colors.TALK_SHADOW),
  });
};
export default createStyles;
