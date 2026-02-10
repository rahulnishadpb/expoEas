import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      marginTop: -5,
      marginBottom: 0,
    },
    radioWrapper: {
      paddingVertical: 7,
      paddingHorizontal: 14,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: Colors.GREY_BORDER,
      backgroundColor: Colors.BG_DARK,
    },
    radioSelected: {
      backgroundColor: Colors.BLUE_D1,
    },
    textDefault: {
      color: Colors.BLACK,
      fontSize: 14,
    },
    textSelected: {
      color: Colors.WHITE,
      fontWeight: '500',
    },
    radioGroup: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 12,
      flexWrap: 'wrap',
    },
    labelRow: {
      flexDirection: 'row',
      gap: 5,
      alignItems: 'center',
    },
    textLbl: {
      color: Colors.BLACK,
    },
    tooltipContainer: {
      marginBottom: -7,
    },
    errorAsterisk: {
      color: Colors.RED,
      fontSize: 24,
      marginTop: 5,
    },
    disabledOpacity: {
      opacity: 0.5,
    },
    lastValueRow: {
      flexDirection: 'row',
      gap: 20,
      marginTop: 8,
    },
    lastValueLabel: {
      color: Colors.TEXT_PRIMARY,
    },
    lastValueText: {
      color: Colors.BLUE_D1,
      textDecorationStyle: 'solid',
      textDecorationLine: 'underline',
    },
  });
};
export default createStyles;

