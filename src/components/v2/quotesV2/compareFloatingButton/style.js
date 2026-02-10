import {StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../../utilities/Style';
import {generateboxBottomShadowStyle} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  floatingCompareContainer: {
    borderWidth: 0.5,
    borderTopRightRadius: 18,
    borderColor:Colors.BORDER1,
    backgroundColor:Colors.WHITE,
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    padding: '5%',
    width: '62%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  floatingInnerText: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    color: 'grey',
  },
  floatingTopChevron: {
    borderRadius: 90,
    height: 20,
    width: 20,
    backgroundColor: Colors.BLUE_D1,
    marginLeft: '5%',
    padding: '1.5%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevronUpText: {
    color:'white',
     fontSize: 15,
      textAlign: 'center'
    },
});
}
export default createStyles;