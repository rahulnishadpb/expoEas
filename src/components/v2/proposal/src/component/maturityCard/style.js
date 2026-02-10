import {StyleSheet} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 5,
      marginTop: 15,
      flexWrap: 'wrap',
    },
    label: {
      fontSize: 13,
      color: Colors.BLACK,
      fontWeight: '500',
    },
    value: {
      fontSize: 14,
      color: Colors.BLACK,
      fontWeight: '600',
    },
    rate: {
      fontSize: 13,
      color: Colors.BLACK,
      fontWeight: '400',
    },
    mtInfo: {
      position: 'relative',
      flexDirection: 'row',
      alignItems: 'center',
    },
    icon: {
      marginHorizontal: 4,
    },
    iconColor: Colors.BLUE_TEXT1,
    tooltip: {
      position: 'absolute',
      width: 280,
      backgroundColor: Colors.BLUE_TEXT1,
      padding: 16,
      borderRadius: 6,
      right: -60,
      top: 25,
      zIndex: 999,
      elevation: 5,
    },
    tooltipItem: {
      flexDirection: 'row',
      gap: 7,
      marginBottom: 8,
    },
    arrow: {
      color: Colors.WHITE,
      fontSize: 12,
    },
    star: {
      color: Colors.WHITE,
      fontSize: 12,
    },
    tooltipText: {
      color: Colors.WHITE,
      fontSize: 12,
      flex: 1,
    },
    year: {
      fontSize: 11,
      fontWeight: '400',
      textAlign: 'center',
      color: Colors.BLUE_TEXT1,
      backgroundColor: Colors.LIGHT_GRAY,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 3,
    },
  });
}
export default createStyles;
