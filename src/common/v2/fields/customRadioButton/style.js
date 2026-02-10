import {margin, padding} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';
const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
    },
    radioGroupContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    radioGroupLabel: {
      fontSize: 15,
      fontWeight: '600',
      color: Colors.V2_Text || '#1E293B',
      lineHeight: 20,
    },
    radioGroupLabelError: {
      color: Colors.RED,
    },
    radioGroupLabelDisabled: {
      color: Colors.GRAY1 || '#94A3B8',
    },
    optionsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    radioContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 24,
      marginBottom: 8,
    },
    radioButtonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 6,
      paddingHorizontal: 4,
    },
    radioOuter: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.WHITE,
    },
    radioInner: {
      width: 12,
      height: 12,
      borderRadius: 6,
    },
    radioLabel: {
      fontSize: 15,
      fontWeight: '500',
      marginLeft: 10,
      color: Colors.BLUE1 || '#3B82F6',
      letterSpacing: 0.2,
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
  });
};

export default createStyles;
