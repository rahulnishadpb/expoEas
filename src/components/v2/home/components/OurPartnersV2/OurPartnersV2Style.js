import {margin, padding} from '../../../../../utilities/Style';
const {StyleSheet} = require('react-native');

const createStyles = () => {
  return StyleSheet.create({
    container: {
      paddingVertical: 16,
      backgroundColor: '#0065FF',
    },
    sectionHeading: {
      marginBottom: 16,
      marginHorizontal: 16,
    },
    sectionHeadingText: {
      fontSize: 18,
      fontWeight: '700',
      color: '#FFFFFF',
    },
    scrollContainer: {
      height: 90, // Height for 2 rows
      overflow: 'hidden',
    },
    listContainer: {
      ...padding('1%', '3%'),
      flexDirection: 'row',
    },
    partnerContainerBottom: {
      marginTop: 8,
    },
    columnContainer: {
      alignItems: 'center',
      justifyContent: 'flex-start',
      marginRight: 8,
    },
    partnerContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
    },
    logoBox: {
      width: '100%',
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      padding: 12,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 3,
      minHeight: 70,
    },
    partnerLogo: {
      width: '100%',
      height: 50,
    },
  });
};
export default createStyles;

