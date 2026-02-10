import getColors from '../../../../../utilities/Color';
import { margin, padding } from '../../../../../utilities/Style';
const { StyleSheet, Platform } = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    uploadMainContainer: {
      backgroundColor: Colors.WHITE,
      height: 55,
      justifyContent: 'center',
      alignSelf: 'center',
      ...margin(15, 0, 5, 0),
      borderColor: Colors.BLUE_D1,
      borderRadius: 6,
      borderWidth: 1,
      width: '100%',
    },
    uploadMainContainerError: {
      backgroundColor: Colors.WHITE,
      height: 55,
      justifyContent: 'center',
      alignSelf: 'center',
      ...margin(15, 0, 5, 0),
      borderColor: Colors.RED,
      borderRadius: 6,
      borderWidth: 1,
      width: '100%',
    },
    label: {
      position: 'absolute',
      top: -29,
      zIndex: 1,
      ...margin(0, 0, 0, '5%'),
      maxWidth: '100%',
      backgroundColor: Colors.WHITE,
    },
    labelGray: {
      position: 'absolute',
      top: 0,
      zIndex: 1,
      ...margin(0, 0, 0, '4.5%'),
      width: '70%',
    },
    labelText: {
      color: Colors.BLUE_D1,
      fontWeight: '500',
      ...margin(0, 5),
    },
    labelTextCheckBoxupload: {
      color: Colors.BLUE_D1,
      fontWeight: '500',
    },
    labelTextGray: {
      color: Colors.GRAY1,
      fontWeight: '500',
      fontSize: 16,
      opacity: 0.5,
    },
    viewText: {
      color: 'white',
      fontSize: 14,
      fontWeight: '600',
    },
    labelTextError: {
      color: Colors.RED,
    },
    textInputSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: '5%',
    },
    textuploadTextSection: {
      maxWidth: 216,
      fontSize: 16,
      fontWeight: 'normal',
      color: Colors.V2_Text,
    },
    section1: {
      width: '80%',
    },
    section2: {
      width: '20%',
    },
    textYears: {
      fontSize: 15,
      fontWeight: '600',
      color: Colors.BLUE_D1,
    },
    useAsCalender: {
      width: '90%',
      flexWrap: 'wrap',
      ...margin(10, 0, 0, 0),
      fontSize: 19,
      fontWeight: '600',
      color: Colors.V2_Text
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
    currentlySelected: {
      width: 124,
      height: 17,
      fontSize: 14,
      fontWeight: '500',
      color: Colors.BLUE_D1,
    },
    dropdown: {
      backgroundColor: Colors.WHITE,
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      borderRadius: 4,
      borderColor: '#ccc',
      borderWidth: 1,
      padding: 5,
    },
    overlay: {
      flex: 1,
      backgroundColor: Colors.V2_Text,
    },
    option: {
      margin: '5%',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 10,
      flexDirection: 'row',
    },
    headerContainer: {
      padding: '2.5%',
      borderBottomColor: Colors.GRAY_LINE,
      borderBottomWidth: 1,
      backgroundColor: Colors.WHITE
    },
    headerText: {
      color: Colors.V2_Text,
      fontSize: 14,
      fontWeight: '600'
    },
    screenContainer: {
      backgroundColor: Colors.WHITE,
      position: 'absolute',
      width: '50%',
      top: 0,
      left: '50%',
      zIndex: 1,
      borderRadius: 10,
    },
  });
}
export default createStyles;