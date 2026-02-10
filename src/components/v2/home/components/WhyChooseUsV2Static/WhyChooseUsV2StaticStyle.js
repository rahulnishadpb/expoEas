import getColors from '../../../../../utilities/Color';

const {StyleSheet} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      paddingHorizontal: 16,
      paddingVertical: 50,
      backgroundColor:Colors.WHITE, // Very light blue background
    },
    sectionHeading: {
      alignItems: 'flex-start',
      marginBottom: 24,
    },
    sectionHeadingText: {
      fontSize: 16,
      fontWeight: '700',
      color: Colors.V2_Text,
      textAlign: 'left',
    },
    listContainer: {
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 16,
    },
    featureContainerWrapper: {
      marginHorizontal: 4,
      borderRadius: 12,
      // Move shadow to the non-gradient wrapper to avoid BVLinearGradient shadow warning
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
    },
    borderGradient: {
      borderRadius: 12,
      padding: 2, // This creates the 1px border effect
    },
    featureContainer: {
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
      // paddingTop: 8,
      // paddingLeft: 8,
      // paddingRight: 8,
      // paddingBottom: 16,
      borderRadius: 12,
      height: '100%',
      flex: 1,
      overflow: 'hidden',
    },
    contentWrapper: {
      width: '100%',
      padding: 8,
      flex: 1,
      justifyContent: 'flex-start',
    },
    iconWrapper: {
      width: '100%',
      alignItems: 'flex-start',
    },
    featureIcon: {
      width: 48,
      height: 48,
      marginBottom: 6,
    },
    featureTitle: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.V2_Text,
      textAlign: 'left',
      marginBottom: 6,
    },
    featureDescription: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.GRAY1,
      textAlign: 'left',
      paddingBottom: 2,
    },
  });
};
export default createStyles;

