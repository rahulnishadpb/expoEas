import getColors from '../../../../../utilities/Color';
const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      marginHorizontal: 16,
      overflow: 'hidden',
      marginBottom: 16,
    },
    carouselContainer: {
    },
    bannerImage: {
      width: '100%',
      height: '100%',
      borderRadius: 18,
    },
    dotContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 14,
    },
    activeDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: Colors.BLUE_D1,
      marginHorizontal: 4,
    },
    inActiveDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: Colors.GRAY,
      marginHorizontal: 4,
    },
  });
};
export default createStyles;

