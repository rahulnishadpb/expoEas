import getColors from '../../../../../utilities/Color';
import {margin, padding} from '../../../../../utilities/Style';
const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    dobMainContainer: {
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
    dobMainContainerError: {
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
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      ...margin(0, 0, 0, 18),
      maxWidth: '100%',
    },
    labelGray: {
      position: 'absolute',
      top: 0,
      backgroundColor: Colors.WHITE,
      zIndex: 1,
      ...margin(0, 0, 0, 15),
      maxWidth: '100%',
    },
    labelText: {
      color: Colors.BLUE_D1,
      fontWeight: '500',
      ...margin(0, 5),
    },
    labelTextCheckBoxDob: {
      color: Colors.BLUE_D1,
      fontWeight: '500',
    },
    labelTextGray: {
      color: Colors.GRAY1,
      fontWeight: '500',
      fontSize: 16,
      opacity: 0.5,
    },
    labelTextError: {
      color: Colors.RED,
    },
    textInputSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: '5%',
    },
    textDobTextSection: {
      maxWidth: 216,
      fontSize: 16,
      fontWeight: 'normal',
      color: Colors.V2_Text,
    },
    textYearsSection: {
      backgroundColor: Colors.GRAY1,
      borderRadius: 6,
      ...padding(5, 5, 0, 6),
      width: 64,
    },
    textYears: {
      height: 20,
      fontSize: 11,
      fontWeight: '600',
      color: Colors.WHITE,
    },
    useAsCalender: {
      width: '90%',
      flexWrap: 'wrap',
      ...margin(10, 0, 0, 0),
      fontSize: 19,
      fontWeight: '600',
      color: Colors.V2_Text,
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
  });
};
export default createStyles;
