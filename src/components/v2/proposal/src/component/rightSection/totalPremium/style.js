import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    bottomPremium: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    labelContainer: {
      marginBottom: 0,
    },
    premiumLabel: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.BLACK,
    },
    amountContainer: {
      flexDirection: 'row',
    },
    premiumAmount: {
      fontWeight: '700',
      fontSize: 16,
      color:Colors.BLACK
    },
    perUnitText: {
      fontSize: 12,
      paddingBottom: 2,
      color:Colors.GRAY,
      marginTop: 3
    },
    paymentFrequencyText: {
      fontSize: 12,
      fontWeight: '500',
      color:Colors.BLACK,
      marginTop: 3
    },
  });
}
export default createStyles;
