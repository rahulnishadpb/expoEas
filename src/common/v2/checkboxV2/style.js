import getColors from '../../../utilities/Color';
import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../utilities/Style';
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    checkboxContainer: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    isCircularcheckboxChecked: {
      height: 24,
      width: 24,
      maxWidth: '100%',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: Colors.BLUE_D1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    isCircularcheckboxUnChecked: {
      height: 24,
      width: 24,
      maxWidth: '100%',
      borderRadius: 12,
      borderWidth: 2,
      borderColor: Colors.GRAY_LINE,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxChecked: {
      width: 20,
      height: 20,
      maxWidth: '100%',
      borderRadius: 4,
      borderWidth: 2,
      borderColor: Colors.WHITE,
      backgroundColor: Colors.BLUE_D1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxUnchecked: {
      width: 20,
      height: 20,
      maxWidth: '100%',
      borderRadius: 4,
      borderWidth: 2,
      borderColor: Colors.GRAY1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkmark: {
      color: Colors.WHITE,
      fontSize: 14,
    },
    dotMark: {
      height: 12,
      width: 12,
      borderRadius: 6,
      backgroundColor: Colors.BLUE_D1,
    },

    // CheckboxRadioFilters  Style start
    checkboxRadioFiltersContainer: {
      ...padding('2.5%'),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.BLUE1,
      borderColor: Colors.GREY_LINE_BORDER,
      borderWidth: 1,
      borderRadius: 5,
    },
    checkboxRadioFiltersLabel: {
      color: Colors.WHITE,
      fontSize: 14,
    },

    // // CheckboxRadioFilters  Style end
  });
};
export default createStyles;
