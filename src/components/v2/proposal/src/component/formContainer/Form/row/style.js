import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      // Empty for now, can be extended if needed
    },
    fieldContainer: {
      marginBottom: 30,
    },
    fieldContainerMobile: {
      width: '100%',
      marginBottom: 30,
    },
    fieldContainerDesktop: {
      width: '50%',
      marginBottom: 30,
    },
  });
}
export default createStyles;
