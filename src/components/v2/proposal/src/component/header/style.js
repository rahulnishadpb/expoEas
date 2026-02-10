import {StyleSheet} from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    headerContainer: {
      position: 'fixed',   
      borderBottomWidth: 0.5,
      borderBottomColor: Colors.GRAY1,
    },
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: Colors.WHITE, 
      paddingBottom: 12,
      paddingHorizontal: 16,   
    },    
    headerContent: {
      flexDirection:'row',
      justifyContent:'space-between',
      alignItems:'center',
      gap: 10,
    },
    titleContainer: {
      fontSize: 16,
    },
    titleText: {
      fontSize: 20,
      fontWeight: '500',
      color: Colors.BLACK,
    },
    logoContainer: {
      // Empty for now, can be extended if needed
    },
    logoImage: {
      width: 100,
      height: 100,
    },
    backIconColor: Colors.CHECK_BLUE,
  });
}
export default createStyles;
