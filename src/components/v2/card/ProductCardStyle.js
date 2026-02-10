import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';
import {padding} from '../../../utilities/Style';

const createStyles = (cardWidth = 80, cardHeight = 78) => {
  const Colors = getColors();
  // Ensure minimum values to prevent rendering issues
  const cardInnerWidth = Math.max(60, cardWidth || 80);
  const cardInnerHeight = Math.max(58, cardHeight || 78);

  // Calculate proportional values based on card width (using 80 as base)
  // Clamp scaleFactor between 0.75 and 1.5 to prevent extreme scaling
  const baseWidth = 80;
  const scaleFactor = Math.max(0.75, Math.min(1.5, cardInnerWidth / baseWidth));

  return StyleSheet.create({
    cardWrapper: {
      width: cardInnerWidth,
      height: cardInnerHeight,
      marginBottom: Math.round(20 * scaleFactor),
      alignSelf: 'center',
    },
    card: {
      width: cardInnerWidth,
      height: cardInnerHeight,
      backgroundColor: '#F5F9FF',
      borderRadius: Math.round(10 * scaleFactor),
      alignItems: 'center',
      justifyContent: 'flex-start',
      overflow: 'hidden',
      position: 'relative',
    },
    discountBanner: {
      width: '100%',
      backgroundColor: Colors.PRODUCT_MSG_CARD,
      borderTopLeftRadius: Math.round(10 * scaleFactor),
      borderTopRightRadius: Math.round(10 * scaleFactor),
      paddingVertical: Math.round(4 * scaleFactor),
      paddingHorizontal: Math.round(4 * scaleFactor),
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: Math.round(14 * scaleFactor),
    },
    discountText: {
      fontSize: Math.max(7, Math.round(8.5 * scaleFactor)),
      fontWeight: '600',
      color: Colors.V2_Text,
      textAlign: 'center',
    },
    iconContainer: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      ...padding('2.5%'),
      flex: 1,
    },
    iconContainerWithBanner: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      ...padding('2.5%'),
      flex: 1,
    },
    cardIcon: {
      width: Math.round(32 * scaleFactor),
      height: Math.round(28 * scaleFactor),
    },
    textContainer: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: Math.round(6 * scaleFactor),
      paddingHorizontal: Math.round(4 * scaleFactor),
      marginTop: Math.round(6 * scaleFactor),
    },
    productName: {
      fontSize: Math.max(9, Math.round(11 * scaleFactor)),
      fontWeight: '500',
      color: Colors.V2_Text,
      textAlign: 'center',
      lineHeight: Math.max(9, Math.round(11 * scaleFactor)),
    },
  });
};

export default createStyles;
