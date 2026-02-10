import getColors from '../../../../../utilities/Color';
import {padding, margin} from '../../../../../utilities/Style';

const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    pageConatiner: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    updateContainer: {
      ...padding('3.5%'),
      ...margin('2.5%'),
      borderRadius: 8,
      backgroundColor: Colors.SELECT_BLUE,
    },
    labelText: {
      textAlign: 'center',
      color: 'white',
      fontSize: 16,
      fontWeight: 500,
    },
    errorText1: {
      ...margin('1.5%'),
      ...padding('1.5%'),
      color: Colors.RED,
      fontSize: 14,
    },
    topHead: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: Platform.OS === 'android' ? 22 : 0,
      ...padding('3%'),
      backgroundColor: Colors.EDIT_TOP,
    },
    topHeadText: {
      fontSize: 16,
      fontWeight: 600,
      color: Colors.V2_Text,
    },
    crossIco: {
      fontSize: 25,
      color: Colors.V2_Text,
      transform: [{rotate: '45deg'}],
    },
    tabLabel: {
      ...padding('5.5%'),
      color: Colors.SELECT_BLUE,
      fontWeight: 600,
    },
    tabLabel: {
      paddingHorizontal: 16,
      paddingVertical: 15,
      fontWeight: '600',
    },
    bottomBorder: {
      borderBottomWidth: 3,
      borderBottomColor: Colors.SELECT_BLUE,
    },
    testBg: {
      backgroundColor: 'red',
    },
    formSection: {
      ...padding('3.5%', '2.5%', '2.5%', '2.5%'),
    },
    TabsOuter: {
      flexDirection: 'row',
      borderBottomWidth: 1,
      borderBottomColor: '#e3eaf9',
    },
    tabWrapper: {
      marginRight: 8,
    },
    activeTabWrapper: {
      borderBottomWidth: 3,
      borderBottomColor: Colors.SELECT_BLUE,
    },
    // ==============
  });
};
export default createStyles;
