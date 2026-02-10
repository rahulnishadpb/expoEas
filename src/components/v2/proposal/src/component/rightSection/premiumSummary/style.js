import { StyleSheet, Dimensions } from 'react-native';
import getColors from '../../../../../../../utilities/Color';
const { width, height } = Dimensions.get('window');

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    overlayWrapper: {
      position: 'absolute',
      bottom: 0,
      left: -11,

      height,
      width,
      zIndex: 999,
      justifyContent: 'flex-end',
    },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    overlay: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      paddingBottom: 36,
      left: -0,
      backgroundColor: 'rgba(255,255,255,0.9)',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      zIndex: 2,
    },
    container: {
      backgroundColor: Colors.LIGHT_BLUE,
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0,
      paddingTop: 20,
      paddingBottom: 15,
    },
    accordionWrapper: {
      alignItems: 'center',
      paddingVertical: 8,
    },
    accordionCircle: {
      width: 20,
      height: 20,
      backgroundColor: '#ccc',
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    header: {
      paddingHorizontal: 20,
      paddingBottom: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    heading: {
      fontSize: 18,
      fontWeight: '600',
      color: Colors.BLACK,
    },
    inner: {
      // paddingHorizontal: 20,
      marginTop: 8,
      borderTopColor: '#dfe1e6',
      borderTopWidth: 0,
    },
    imageContainer: {
      borderWidth: 1,
      borderColor: Colors.BORDER1,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 6 ,
      padding: 5,
      paddingHorizontal: 10,
      backgroundColor: '#fff',
    },
    block: {
      backgroundColor: Colors.WHITE,
      padding: 15,
      marginBottom: 20,
    },
    logoDetails: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
      gap: 20,
    },
    logo: {
      width: 50,
      height: 34,
    },
    info: {},
    providerName: {
      fontWeight: '700',
      color: Colors.BLUE_THEME,
    },
    planName: {
      color: Colors.GRAY_TEXT,
    },
    aedSection: {
      marginTop: 10,
      gap: 6,
    },
    aedRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    aedLabel: {
      color: Colors.GRAY_TEXT,
    },
    aedValue: {
      fontWeight: 'bold',
      color: Colors.BLUE_THEME,
    },
  });
};
export default createStyles;
