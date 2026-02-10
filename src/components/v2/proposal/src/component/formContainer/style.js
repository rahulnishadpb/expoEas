import { StyleSheet } from 'react-native';
import getColors from '../../../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      backgroundColor: Colors.WHITE,
    },
    postProposalCont: {

    },
    note: {
      padding: 10
    },
    localScroll: {
    },
    scrollContainer: {
      backgroundColor: Colors.WHITE,
    },
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 10,
      right: 0,
      width: '100%',
      alignItems: 'center',
      zIndex: 999,
    },
    loadingContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    },
    errorContainer: {
      height: 500,
      justifyContent: 'center',
      alignItems: 'center'
    },
    formContainer: {
      padding: '5.5%',
      paddingTop: 0
    },
    noticeContainer: {
      marginHorizontal: 16,
      marginTop: -20
    },
    spacer: {
      height: 200
    }
  });
}
export default createStyles;
