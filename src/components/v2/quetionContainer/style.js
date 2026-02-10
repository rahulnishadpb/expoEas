import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';
import {margin} from '../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    quetionMainContainer: {
      backgroundColor: Colors.WHITE,
      flex: 1,
    },
    currentlySelectedCardContainer: {},
    subTitleContainer: {
      width: '95%',
      ...margin('1.5%', '2.5%'),
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    subTitle: {
      fontSize: 19,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    subDescription: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.V2_Text,
    },
    subTitle1: {
      width: '90%',
      ...margin('1.5%', 0),
      fontSize: 16,
      flexWrap: 'wrap',
      fontWeight: '500',
      color: Colors.V2_Text,
    },
    compoundContainer: {
      ...margin(0, 10),
      flexDirection: 'row',
    },
    compoundInput: {
      width: '50%',
    },
    NoncompoundInput: {
      ...margin(0, '5%', '3%', '5%'),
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
    currentlySelected: {
      width: 124,
      height: 17,
      fontSize: 14,
      fontWeight: '500',
      color: Colors.BLUE_D1,
      marginHorizontal: 20,
    },
    errorMessage: {
      fontSize: 11,
      color: Colors.RED,
    },
    proceedButtonContainer: {
      width: '90%',
      alignSelf: 'center',
      marginTop:12,
      marginBottom: 20,
      borderColor: Colors.GRAY,
      borderTopWidth: 1,
      backgroundColor: Colors.WHITE,
    },
    informationIcon: {
      height: 12,
      width: 12,
      ...margin('0%', '0%', '0%', '1.5%'),
    },
    container: {
      width: '90%',
      position: 'absolute',
      bottom: 0,
      right: '5%',
    },
    tagsStyles: {
      strong: {
        color: Colors.V2_Text,
      },
      p: {
        color: Colors.V2_Text,
      },
      a: {
        color: Colors.BLUE_D1,
      },
    },
    baseStyle: {
      color: Colors.V2_Text,
      fontSize: 14,
    },
  });
};
export default createStyles;
