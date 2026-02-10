import getColors from '../../../../../utilities/Color';
import {padding, margin} from '../../../../../utilities/Style';

const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    multitMainContainer: {
      backgroundColor: Colors.WHITE,
      ...padding('2%'),
    },
    multiOptionContainerStyle: {
      borderRadius: 7,
      backgroundColor: Colors.BG_DR_COLOR,
      // color: Colors.V2_Text,
      ...margin(0, 5, 0, 5),
    },
    multiOptionsLabelStyle: {
      color: Colors.V2_Text,
      fontSize: 16,
      fontWeight: '500',
    },
    containerStyle: {
      width: '100%',
      backgroundColor: Colors.WHITE,
    },
    dropDownContainerStyle: {
      backgroundColor: Colors.BG_DARK,
      borderColor: Colors.CARD_BORDER,
      height: 300,
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
    multipleDestinations: {
      fontSize: 13,
      color: Colors.V2_Text,
      marginVertical: '5%',
    },
  });
};
export default createStyles;
