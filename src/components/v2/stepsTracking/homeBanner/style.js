import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../../utilities/Color';
import {margin, padding} from '../../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    bannerContainer: {
      width: '94%',
      borderRadius: 16,
      overflow: 'hidden',
      marginHorizontal: '3%',
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 6,
    },
    gradientBackground: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#0065ff', // Fallback color
      ...padding('3%', '4%', '5%', '4%'),
    },
    contentSection: {
      flex: 0.7,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    imageSection: {
      flex: 0.3,
      justifyContent: 'center',
      alignItems: 'center',
    },
    mainTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: Colors.WHITE
    },
    subtitle: {
      fontSize: 14,
      color: Colors.WHITE,
      lineHeight: 20,
      flexWrap: 'wrap',
      marginTop: 10,
    },
    ctaButton: {
      backgroundColor: Colors.BANNER_CTA_ORANGE, // Orange gradient color
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 8,
      marginTop: 14,
    },
    buttonText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.WHITE,
      textAlign: 'center',
      letterSpacing: 0.5,
    },
    bannerImage: {
      width: '110%',
      height: '110%',
      resizeMode: 'contain',
      transform: [{scale: 1.2}],
    },
  });
};

export default createStyles;
