import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../../utilities/Style';
import getColors from '../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    cardContainer: {
        backgroundColor: Colors.WHITE,
        borderWidth: 1,
        borderRadius: 7,
        ...margin('2.5%', '2.5%', '0%', '2.5%'),
        ...padding('1.5%'),
        borderColor: Colors.BORDER1,
      },
      flexSection: {
        flexDirection: 'row',
      },
      talkToExpertSection: {
        alignItems: 'center',
        backgroundColor: Colors.BG_SHADE,
        borderRadius: 5,
        width: '20%',
        ...padding('2.5%'),
        ...margin('1.5%'),
      },
      talkToExpertText: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 18,
        color: Colors.TEXT_VALUE,
      },
      talkToExpertText1: {
        color: Colors.THANKYOU_LIGHTEST_BLUE,
        textAlign: 'left',
        fontSize: 12,
        fontWeight: '600',
      },
      talkToExpertClick: {
        ...margin('1.5%'),
        flexDirection: 'row',
      },
      chevronImg:{
        height: 8,
        width: 8,
        alignSelf: 'center',
        tintColor: Colors.BLUE_D1
      },
  });
}
export default createStyles;