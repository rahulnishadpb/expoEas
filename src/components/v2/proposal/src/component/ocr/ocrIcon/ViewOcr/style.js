import { StyleSheet, Dimensions } from 'react-native';
import getColors from '../../../../../../../../utilities/Color';

const { width } = Dimensions.get('window');

// Create a function that returns styles with current colors
const getStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: Colors.BACKDROP,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 15,
    },
    popup: {
      width: Math.min(530, width - 30),
      backgroundColor: Colors.WHITE,
      borderRadius: 9,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
      shadowColor: Colors.BLACK,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 15,
      elevation: 5,
      overflow: 'hidden',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: Colors.SHADOW_BG_WHITE,
      paddingVertical: 16,
      paddingHorizontal: 13,
      borderBottomWidth: 0.6,
      borderBottomColor: Colors.Border_Gray,
      borderTopLeftRadius: 9,
      borderTopRightRadius: 9,
    },
    headerTitle: {
      fontSize: 11,
      fontWeight: '500',
      color: Colors.BLACK,
    },
    closeButton: {
      backgroundColor: Colors.RED3,
      height: 25,
      width: 25,
      borderRadius: 30,
      alignItems: 'center',
      justifyContent: 'center',
    },
    closeIcon: {
      color: Colors.WHITE,
      fontSize: 24,
      lineHeight: 26,
      transform: [{ rotate: '45deg' }],
      fontWeight: '500',
    },
    body: {
      maxHeight: 320,
      minHeight: 320,
    },
    // ViewOcrData specific styles
    dataWrapper: {
      maxHeight: 300,
    },
    itemContainer: {
      paddingVertical: 11,
      paddingHorizontal: 13,
      borderBottomWidth: 0.6,
      borderBottomColor: Colors.Border_Gray,
    },
    dataHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    headerText: {
      fontSize: 10,
      fontWeight: '500',
      color: Colors.TEXT_PRIMARY,
    },
    buttonGroup: {
      flexDirection: 'row',
      columnGap: 14,
    },
    actionButton: {
      fontSize: 11,
      fontWeight: '500',
      color: Colors.CHECK_BLUE,
      marginLeft: 12,
    },
    detailSection: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 16,
    },
    dataRow: {
      flexDirection: 'row',
      minWidth: '33%',
      gap: 2,
    },
    dataLabel: {
      fontSize: 10,
      fontWeight: '400',
      color: Colors.TEXT_PRIMARY,
    },
    dataValue: {
      fontSize: 10,
      fontWeight: '400',
      color: Colors.TEXT_PRIMARY,
    },
    footer: {
      marginTop: 5,
    },
    footerText: {
      fontSize: 9,
      fontWeight: '400',
      color: Colors.TEXT_SECONDARY,
    },
    noDataContainer: {
      minHeight: 200,
      justifyContent: 'center',
      alignItems: 'center',
    },
    noDataText: {
      fontSize: 11,
      color: Colors.TEXT_PRIMARY,
    },
  });
};

export default getStyles;
