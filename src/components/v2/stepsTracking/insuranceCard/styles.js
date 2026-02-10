import { StyleSheet, Dimensions } from 'react-native';
import getColors from '../../../../utilities/Color';

const { width: screenWidth } = Dimensions.get('window');

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      marginHorizontal: 16,
      marginVertical: 16,
      borderRadius: 16,
      backgroundColor: '#E8F0FE',
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5,
    },
    contentWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 16,
    },
    textSection: {
      flex: 1,
      paddingLeft: 12,
      justifyContent: 'center',
    },
    title: {
      fontSize: 17,
      fontWeight: '700',
      color: '#1E3A8A',
      marginBottom: 8,
      lineHeight: 28,
    },
    subtitle: {
      fontSize: 13,
      fontWeight: '400',
      color: '#475569',
      lineHeight: 22,
    },
    bookButton: {
      marginTop: 12,
      backgroundColor: '#F16038',
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 4,
      alignSelf: 'flex-start',
      shadowColor: '#E67E50',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 3,
    },
    buttonText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#FFFFFF',
      letterSpacing: 0.5,
    },
    imageSection: {},
    cardImage: {
      width: 130,
      height: 130,
    },
  });
};

export default createStyles;
