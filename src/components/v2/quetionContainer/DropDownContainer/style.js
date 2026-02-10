import {StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';
import {margin} from '../../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    currentlySelectedCardContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
    },
    subTitleContainer: {
      width: '100%',
      ...margin('1.5%', 0),
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    subTitle: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.V2_Text,
    },
    subDescription: {
      fontSize: 14,
      fontWeight: '400',
      color: Colors.V2_Text,
    },
    currentlySelected: {
      width: 124,
      height: 17,
      fontSize: 14,
      fontWeight: '500',
      color: Colors.BLUE1,
      marginHorizontal: 20,
    },
    informationIcon: {
      height: 12,
      width: 12,
      ...margin('0%', '0%', '0%', '1.5%'),
    },
  });
};

export default createStyles;

