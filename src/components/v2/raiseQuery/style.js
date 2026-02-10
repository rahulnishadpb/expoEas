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
    riseAQueryMainContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    NoncompoundInput: {
      width: '100%',
    },
    formContainer:{
      flex: 1
    },
    showText: {
      color: Colors.BLUE_D1,
    },
    loaderContainer:{
      marginTop: '50%',
    },
    noDataContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 50
    },
    noDataText: {
      fontSize: 16,
      color: Colors.V2_Text,
      textAlign: 'center',
    },
    Text1: {fontSize: 18, fontWeight: '500', color: Colors.V2_Text},
    section1Heading: {...margin('2.5%', '5%')},
    Text2: {fontSize: 14, fontWeight: '500', color: Colors.V2_Text}, //GRAY1
    section2Heading: {...margin('2.5%', '5%')},
    horizontalDivider: {
      width: '90%',
      height: 1,
      backgroundColor: Colors.GRAY1,
      alignSelf: 'center',
    },
    singleCard: {width: '30%', ...margin('1.5%')},
    cardSubContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      width: '100%',
      marginTop: '2.5%',
    },
    chevron: {
      height: 11,
      width: 15,
      marginLeft: 4,
    },
    errorMsg: {
      fontSize: 14,
      alignSelf: 'center',
      color: Colors.RED,
    },
    errorContainer: {
      width: '90%',
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignSelf: 'center',
    },
    stickyButton: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: Colors.WHITE,
      padding: 10,
      borderTopWidth: 1,
      borderColor: '#ccc',
      zIndex: 10,
    },
    container: {flex: 1,backgroundColor:Colors.WHITE},
    dropdownWrapper: {
      width: '100%',
      alignSelf: 'center',
    },
    keyboardOffsetIOS: 50,
    keyboardOffsetAndroid: 20,
    screenContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    listHeaderContainer: {
      paddingHorizontal: 0,
      paddingTop: 0,
    },
    detailsSection: {
      flexGrow: 1,
      paddingBottom: 100, // Space for sticky footer
    },
    emptyStateContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    emptyStateText: {
      fontSize: 16,
      color: Colors.V2_Text,
      textAlign: 'center',
    },
  });
};
export default createStyles;
