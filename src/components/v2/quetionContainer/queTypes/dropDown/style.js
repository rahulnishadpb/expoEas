import getColors from '../../../../../utilities/Color';
import { margin, padding } from '../../../../../utilities/Style';
const { StyleSheet, Platform } = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create(
    Platform.OS == 'android'
      ? {
        dropDownMainContainer: {
          backgroundColor: Colors.WHITE,
          width: '100%',
          height: 55,
          justifyContent: 'center',
          alignSelf: 'center',
          marginVertical: 15,
          borderColor: Colors.GRAY1,
          borderRadius: 6,
          borderWidth: 1,
        },
        dropDownMainContainer2: {
          backgroundColor: Colors.WHITE,
          width: '100%',
          height: 55,
          justifyContent: 'center',
          alignSelf: 'center',
          ...margin(15, 0, 5, 0),
          borderColor: Colors.BLUE_D1,
          borderRadius: 6,
          borderWidth: 1,
        },
        dropDownMainContainer2Error: {
          backgroundColor: Colors.WHITE,
          width: '100%',
          height: 55,
          justifyContent: 'center',
          alignSelf: 'center',
          ...margin(15, 0, 5, 0),
          borderColor: Colors.RED,
          borderRadius: 6,
          borderWidth: 1,
        },
        screen: {
          flex: 1,
          backgroundColor: Colors.WHITE,
        },
        chevronImg1: {
          height: 15,
          width: 30,
          marginLeft: -5,
        },
        textInputSection: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginHorizontal: 20,
        },
        textDobTextSection: {
          width: '80%',
          fontSize: 16,
          fontWeight: 'normal',
          color: Colors.V2_Text,
          marginHorizontal: 5,
        },
        textDobTextAsPlaceholderSection: {
          width: '80%',
          marginHorizontal: 5,
        },
        textDobTextPlaceholder: {
          fontSize: 16,
          fontWeight: '500',
        },
        chevronSection: { justifyContent: 'center' },

        chevronImg: { height: 15, width: 15 },
        chevronImgShowIndiviusal: { height: 15, width: 15 },

        textYears: {
          height: 20,
          fontSize: 11,
          fontWeight: '600',
          color: '#6f6e6e',
        },
        label: {
          position: 'absolute',
          top: -25,
          flexWrap: 'wrap',
          flexDirection: 'row',
          width: '100%',
        },
        labelGray: {
          position: 'absolute',
          top: 0,
          backgroundColor: Colors.WHITE,
          flexWrap: 'wrap',
          flexDirection: 'row',
          width: '100%',
        },
        labelText: {
          color: Colors.BLUE_D1,
          fontWeight: '500',
          fontSize: 14,
          backgroundColor: Colors.WHITE,
          ...margin(0, 5),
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
        errorMessage: {
          fontSize: 11,
          color: Colors.RED,
        },
        textInputModalSection: {
          flexDirection: 'row',
          ...padding(0, 10),
          ...margin(10, 20, 0),
          alignItems: 'center',
          borderWidth: 0.5,
          borderColor: Colors.BLUE_D1,
        },
        searchIcon: {
          height: 20,
          width: 20,
          ...margin('4%', '5%', 0, 0),
        },
        modalCloseSection: {
          flexDirection: 'row',
          ...margin(0, 20, 10, 20),
          alignItems: 'center',
        },
        modalCloseSectionText: {
          fontSize: 16,
          color: Colors.V2_Text,
          ...margin(5, 10),
        },
        searchIcon: {
          height: 18,
          width: 18,
          ...margin('0%', '5%', 0, 0),
        },
      }
      : {
        dropDownMainContainer: {
          backgroundColor: Colors.WHITE,
          width: '100%',
          height: 55,
          justifyContent: 'center',
          alignSelf: 'center',
          marginVertical: 15,
          borderColor: Colors.GRAY1,
          borderRadius: 6,
          borderWidth: 1,
        },
        dropDownMainContainer2: {
          backgroundColor: Colors.WHITE,
          width: '100%',
          height: 55,
          justifyContent: 'center',
          alignSelf: 'center',
          ...margin(15, 0, 5, 0),
          borderColor: Colors.BLUE_D1,
          borderRadius: 6,
          borderWidth: 1,
        },
        dropDownMainContainer2Error: {
          backgroundColor: Colors.WHITE,
          width: '100%',
          height: 55,
          justifyContent: 'center',
          alignSelf: 'center',
          ...margin(15, 0, 5, 0),
          borderColor: Colors.RED,
          borderRadius: 6,
          borderWidth: 1,
        },

        textInputSection: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginHorizontal: 20,
        },
        textDobTextSection: {
          width: '80%',
          fontSize: 16,
          fontWeight: 'normal',
          color: Colors.V2_Text,
          marginHorizontal: 5,
        },
        textDobTextAsPlaceholderSection: {
          width: '80%',
          marginHorizontal: 5,
        },
        textDobTextPlaceholder: {
          fontSize: 16,
          fontWeight: '500',
        },
        chevronSection: { justifyContent: 'center' },
        chevronImg: { height: 15, width: 15 },
        chevronImgShowIndiviusal: { height: 15, width: 15 },
        textYears: {
          height: 20,
          fontSize: 11,
          fontWeight: '600',
          color: '#6f6e6e',
        },
        label: {
          position: 'absolute',
          top: -30,
          flexWrap: 'wrap',
          flexDirection: 'row',
          width: '100%',
        },
        labelGray: {
          position: 'absolute',
          top: 0,
          backgroundColor: Colors.WHITE,
          flexWrap: 'wrap',
          flexDirection: 'row',
          width: '100%',
        },
        labelText: {
          color: Colors.BLUE_D1,
          fontWeight: '500',
          fontSize: 14,
          backgroundColor: Colors.WHITE,
          ...margin(0, 5),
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
        errorMessage: {
          fontSize: 11,
          color: Colors.RED,
        },
        textInputModalSection: {
          flexDirection: 'row',
          ...padding(10, 10),
          ...margin(10, 20, 0),
          alignItems: 'center',
          borderRadius: 4,
          borderWidth: 0.5,
          borderColor: Colors.BLUE_D1,
        },
        modalCloseSection: {
          flexDirection: 'row',
          ...margin(0, 20, 10, 20),
          alignItems: 'center',
        },
        modalCloseSectionText: {
          fontSize: 16,
          fontWeight: 'bold',
          color: Colors.V2_Text,
          ...margin(5, 10),
        },
        searchIcon: {
          height: 18,
          width: 18,
          ...margin('0%', '5%', 0, 0),
        },
        screen: {
          flex: 1,
          backgroundColor: Colors.WHITE,
        },
        chevronImg1: {
          height: 15,
          width: 30,
          marginLeft: -5,
        },
      },
  );
};
export default createStyles;
