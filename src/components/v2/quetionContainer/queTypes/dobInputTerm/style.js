import getColors from '../../../../../utilities/Color';
import {margin, padding} from '../../../../../utilities/Style';
const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  inputMainContainer: {
    flex: 1,
    alignSelf: 'center',
    width: '100%',
  },
  label: {
    position: 'absolute',
    top: 60,
    backgroundColor: Colors.WHITE,
    zIndex: 1,
    ...margin(0, 0, 0, '5%'),
  },
  labelGray: {
    position: 'absolute',
    top: 60,
    backgroundColor: Colors.WHITE,
    zIndex: 1,
    ...margin(0, 0, 0, '5%'),
  },
  labelText: {
    color: Colors.BLUE_D1,
    fontWeight: '500',
    fontSize: 14,
    alignSelf: 'center',
  },
  labelTextGray: {
    color: Colors.GRAY1,
    fontWeight: '500',
    fontSize: 16,
    opacity: 0.5,
  },
  labelTextError: {
    color: Colors.RED,
    fontWeight: '500',
    fontSize: 14,
    alignSelf: 'center',
  },
  input1: {width: '90%', fontSize: 16, color: Colors.V2_Text},
  input: {
    ...margin('5%', 0, 0, 0),
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.BLUE_D1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    ...(Platform.OS == 'android' && {height: 55}),
    ...(Platform.OS == 'android' ? {...padding(0, '5%')} : {...padding('5%')}),
  },
  inputError: {
    ...margin('5%', 0, 0, 0),
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.RED,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    ...(Platform.OS == 'android' && {height: 55}),
    ...(Platform.OS == 'android' ? {...padding(0, '5%')} : {...padding('5%')}),
  },
  multiLineInput: {
    height: 200,
    textAlignVertical: 'top',
    flexDirection: 'row',
    ...margin(13, 0, 0, 0),
    ...padding(16, 10, 17, 20),
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.BLUE_D1,
  },
  multiLineInputError: {
    height: 200,
    textAlignVertical: 'top',
    flexDirection: 'row',
    ...margin(13, 0, 0, 0),
    ...padding(16, 10, 17, 20),
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.RED,
  },
  errorMessage: {
    fontSize: 11,
    color: Colors.RED,
  },
  ageSuggestionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: Colors.WHITE,
  },
  ageBox: {
    width: '25%',
    height: 40,
    backgroundColor: Colors.WHITE,
    borderWidth: 0.5,
    borderColor: Colors.GRAY_LINE,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  nameText:{
    color:Colors.V2_Text,
    fontSize:12,
  },
  chevronImg:{
    height: 15,
    width: 15,
  },
});
};
export default createStyles;