import getColors from '../../../../../utilities/Color';
const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      paddingHorizontal: 16,
      paddingVertical: 30,
      backgroundColor: '#F5F9FF',
    },
    headerSection: {
      alignItems: 'flex-start',
    },
    title: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.V2_Text,
      textAlign: 'left',
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 6,
      flexWrap: 'wrap',
    },
    googleIcon: {
      height: 24,
      width: 24,
      marginRight: 10,
    },
    ratingSection: {
      flexDirection: 'row',
      alignItems: 'baseline',
      marginRight: 10,
    },
    ratingCurrent: {
      fontSize: 20,
      fontWeight: '700',
      color: Colors.V2_Text,
    },
    ratingTotal: {
      fontSize: 16,
      color: Colors.V2_Text,
      marginLeft: 2,
    },
    profileContainer: {
      alignItems: 'center',
      position: 'absolute',
      top: -28,
      alignSelf: 'center',
      zIndex: 10,
    },
    profileImageBorder: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: '#FFA500',
      padding: 3,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 3,
      elevation: 3,
    },
    profileImage: {
      width: 74,
      height: 74,
      borderRadius: 37,
    },
    listContainer: {
      alignItems: 'center',
      paddingHorizontal: 0,
      marginTop: 6,
    },
    reviewCardWrapper: {
      alignItems: 'center',
      paddingTop: 40,
      paddingBottom: 8,
      marginHorizontal: 4, // Reduced margin for less space between cards
    },
    reviewCard: {
      width: '100%',
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 16,
      paddingTop: 45,
      paddingBottom: 20,
      position: 'relative',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 3,
      minHeight: 240,
    },
    quotationMark: {
      position: 'absolute',
      top: 12,
      left: 18,
      zIndex: 1,
    },
    quotationText: {
      fontSize: 60,
      fontWeight: '700',
      color: '#4285F4',
      lineHeight: 60,
      opacity: 0.25,
    },
    contentContainer: {
      marginTop: 15,
      paddingTop: 5,
      zIndex: 2,
      flex: 1,
    },
    reviewText: {
      fontSize: 16,
      fontWeight: '400',
      color: Colors.V2_Text,
      lineHeight: 24,
      textAlign: 'left',
      marginBottom: 14,
    },
    reviewerName: {
      fontSize: 14,
      fontWeight: '700',
      color: Colors.V2_Text,
      textAlign: 'left',
      marginTop: 6,
    },
    paginationContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      flexWrap: 'wrap',
      marginVertical: 16,
    },
    paginationDot: {
      width: 10,
      height: 10,
      borderRadius: 6,
      backgroundColor: '#CCCCCC',
      marginHorizontal: 4,
    },
    paginationDotActive: {
      backgroundColor: '#4285F4',
      width: 10,
      height: 10,
      borderRadius: 6,
    },
  });
};
export default createStyles;
