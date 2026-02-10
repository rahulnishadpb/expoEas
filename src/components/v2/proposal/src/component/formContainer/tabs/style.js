import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const Colors = getColors();

const createStyles = () => {
  return StyleSheet.create({
    scrollableTabs: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: 10,
      marginBottom: 10,
    },
    navBtn: {
      padding: 4,
      backgroundColor: 'transparent',
    },
    leftNav: {
      transform: [{ rotate: '0deg' }],
    },
    rightNav: {
      transform: [{ rotate: '180deg' }],
    },
    navIcon: {
      width: 20,
      height: 20,
    },
    tabsWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    tabButton: {
      minWidth: 100,
      paddingVertical: 10,
      paddingHorizontal: 8,
      borderRadius: 4,
      marginRight: 8,
      alignItems: 'center',
      borderBottomWidth: 1,
      borderColor: '#E5EAED',
      backgroundColor: 'transparent',
    },
    tabText: {
      fontSize: 14,
      color: Colors.BLUE_THEME,
    },
    activeTab: {
      borderWidth: 1,
      borderBottomWidth: 0,
      borderColor: '#E5EAED',
    },
    activeTabText: {
      color: Colors.BLUE_THEME,
      fontWeight: 500,
    },
    invalidTab: {
      backgroundColor: '#fff8f7',
      borderColor: '#ffefee',
    },
    invalidTabText: {
      color: '#F44336',
    },
  });
};

export default createStyles;
