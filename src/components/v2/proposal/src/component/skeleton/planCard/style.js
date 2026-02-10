import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      width: '100%',
      marginTop: 15,
      borderWidth: 1,
      borderColor: Colors.BORDER_LIGHT,
      borderRadius: 5,
      backgroundColor: Colors.WHITE,
      padding: 10,
    },
    product: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      width: '100%',
    },
    productLeft: {
      width: '40%',
      paddingRight: 10,
    },
    productRight: {
      width: '60%',
      paddingLeft: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      marginTop: 10,
    },
    productInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    productImage: {
      width: 60,
      height: 90,
      borderRadius: 8,
      backgroundColor: Colors.GRAY_LIGHT,
    },
    productTitle: {
      flex: 1,
      paddingLeft: 10,
    },
    titleLine: {
      height: 15,
      borderRadius: 25,
      marginBottom: 5,
      width: '75%',
      backgroundColor: Colors.GRAY_LIGHT,
    },
    subtitleLine: {
      height: 15,
      borderRadius: 25,
      width: '50%',
      backgroundColor: Colors.GRAY_LIGHT,
    },
    productTitleMobile: {
      width: '100%',
      marginBottom: 10,
    },
    amountTag: {
      width: '30%',
      paddingHorizontal: 5,
    },
    priceInfo: {
      minHeight: 60,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    priceLine: {
      height: 15,
      borderRadius: 25,
      width: '80%',
      marginBottom: 5,
      backgroundColor: Colors.GRAY_LIGHT,
    },
    priceSmall: {
      height: 15,
      borderRadius: 25,
      width: '50%',
      backgroundColor: Colors.GRAY_LIGHT,
    },
  });
}
export default createStyles;
