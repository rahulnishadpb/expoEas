import getColors from '../../../utilities/Color';
import {margin} from '../../../utilities/Style';
const {StyleSheet} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    container1: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    // Header Styles - matching query screen
    headerContainer: {
      backgroundColor:Colors.BLUE21, // Dark blue background
      paddingTop: 20,
      paddingBottom: 30,
      paddingHorizontal: 20,
      position: 'relative',
      overflow: 'hidden',
    },
    gridPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: '#052f5f',
      opacity: 0.1,
    },
    headerContent: {
      zIndex: 2,
      position: 'relative',
    },
    backButton: {
      marginBottom: 16,
    },
    backIcon: {
      height: 24,
      width: 24,
      tintColor:Colors.WHITE,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      color: Colors.WHITE,
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 16,
      color: '#E3F2FD',
      fontWeight: '400',
    },
    // List Styles
    listContent: {
      flexGrow: 1,
      paddingBottom: 20,
    },
    // Empty State Styles
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    magnificationSearchIcon: {
      height: 90,
      width: 90,
      ...margin(0, 0, '2.5%'),
    },
    noRecaentSearchesText: {
      fontSize: 20,
      fontWeight: '400',
      color: Colors.V2_Text,
      ...margin('2.5%'),
      textAlign: 'center',
    },
    // See More Footer
    seeMoreContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 20,
      paddingHorizontal: 20,
    },
    seeMoreText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.BLUE21 || '#0065ff',
      textDecorationLine: 'underline',
      textDecorationThickness: 2,
      marginRight:4,
      paddingBottom: 2,
    },
    seeMoreIcon: {
      width: 10,
      height: 10,
    },
  });
};
export default createStyles;
