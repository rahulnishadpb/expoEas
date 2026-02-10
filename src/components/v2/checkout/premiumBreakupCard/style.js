import {Platform, StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = useMemo(() => getColors(), []);
  return StyleSheet.create({
    premiumBreakupCardContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    premiumBreakupCard: {
      backgroundColor: Colors.BG_DARK,
      borderWidth: 1,
      borderRadius: 7,
      width: '95%',
      borderColor: Colors.CARD_BORDER,
    },
    premiumBreakupCardHeader: {
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
      ...padding('5%'),
      borderBottomWidth: 0.5,
      borderBottomColor: Colors.GRAY_LINE,
    },
    premiumBreakupCardSubContaine: {
      ...padding('2.5%', '5%'),
    },
    premiumBreakupCardSubContainer2: {
      ...padding(0, '5%'),
    },
    premiumBreakupCardContentSection: {
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: Colors.BG_DARK,
      flexDirection: 'row',
      marginVertical: '2.5%',
    },
    premiumBreakupAddonSection: {
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: Colors.BG_DARK,
      flexDirection: 'row',
      ...margin('2.5%', 0),
    },
    container: {
      position: 'relative',
    },
    text: {
      fontSize: 14,
      textAlign: 'right',
      color: Colors.V2_Text,
    },
    text2: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    text3: {
      fontSize: 18,
      fontWeight: '700',
      color: Colors.V2_Text,
    },
    text4: {
      fontSize: 13,
      fontWeight: '700',
      color: Colors.BLUE1,
    },
    strike: {
      position: 'absolute',
      top: '50%',
      width: '100%',
      height: 2,
      backgroundColor: Colors.V2_Text,
      transform: [{rotate: '-8.5deg'}],
    },
    premiumBreakupCardFooter: {
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
      ...padding('5%'),
      borderTopWidth: 0.5,
      borderTopColor: '#C1D4F9',
      backgroundColor: Colors.BG_DARK,
      // backgroundColor: Colors.FORM_BG1,
    },
    ...generateboxBottomShadowStyle(0, 0, '#a9c8ff', 0.35, 3, 5, '#a9c8ff'),
    ...generateBoxTopShadowStyle(0, 0, '#a9c8ff', 0.35, 3, 5, '#a9c8ff'),
  });
};
export default createStyles;
