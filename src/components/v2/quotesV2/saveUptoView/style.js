import {StyleSheet} from 'react-native';

import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    svg: {
      width: 50,
      height: 50,
    },
    rateText: {
      position: 'absolute',
      color: 'white',
      fontSize: 10,
      fontWeight: 'bold',
    },
    floatingShortlistSection: {
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      bottom: 90,
      right: 10,
    },
  });
};
export default createStyles;
