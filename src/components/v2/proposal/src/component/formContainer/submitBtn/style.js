import {Platform, StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    submitBtnContainer: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: Platform.OS == 'android' ? 60 : 45,
      minHeight: 100,
      borderTopColor: Colors.BLACK,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      position:'relative',
      left:-11,
      shadowColor: Colors.BLACK,
      width:'100%',
      shadowOffset: {
        width: 0,
        height: -2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 5,
      backgroundColor: Colors.BG_DARK,
    },
    premiumSummaryRow: {
      flexDirection: 'row',
      gap: 5,
    },
    arrowCircleContainer: {
      // Empty for now, can be extended if needed
    },
    arrowCircle: {
      height: 20,
      width: 20,
      borderRadius: 10,
      backgroundColor: Colors.LIGHT_GRAY,
      alignItems: 'center',
      justifyContent: 'center',
    },
    arrowIconColor: Colors.GRAY_DARK,
    proceedBtnCntr: {
      backgroundColor: Colors.ORANGE, 
      borderRadius: 4, 
      overflow: 'hidden',
      height: 42,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      alignSelf: 'flex-end',
      paddingHorizontal: 20,
    },
    proceedBtnText: {
      color: Colors.WHITE, 
      fontWeight: '700', 
    },
    TxtCls: {
      color: Colors.BLACK
    },
    rightSection: {
      width: '30%',
      marginTop: -10,
      alignItems: 'flex-end',
    },
    totalPremiumContainer: {
      padding: 10,
      paddingLeft: 0
    },
  });
}
export default createStyles;
