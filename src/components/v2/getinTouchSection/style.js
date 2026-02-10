import { StyleSheet } from 'react-native';
import { margin, padding } from '../../../utilities/Style';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    getInTouchMainContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      ...margin('7%', 0, 0, 0),
    },
    getInText: {
      width: 280,
      fontSize: 40,
      fontWeight: 'bold',
      color: Colors.GRAY30,
    },
    text1: {
      width: 350,
      fontSize: 15,
      fontWeight: '500',
      color: Colors.V2_Text,
      opacity: 0.6,
      ...margin(20, 0, 0, 0),
    },
    text2: {
      width: 280,
      fontSize: 15,
      fontWeight: '500',
      color: Colors.V2_Text,
      opacity: 0.5,
      alignItems: 'center',
      textAlign: 'left',
      ...margin(0, 0, 3, 15),
    },
    text3: {
      fontSize: 17,
      fontWeight: '500',
      color: Colors.GRAY5,
      alignItems: 'center',
      textAlign: 'left',
      ...margin(0, 0, 0, 15),
    },
    text4: {
      width: 238,
      fontSize: 15,
      fontWeight: '500',
      color: Colors.BLUE_D1,
      alignItems: 'center',
      textAlign: 'left',
      ...margin(0, 0, 0, 15),
    },
    section: {
      flexDirection: 'row',
      alignItems: 'center',
      ...margin('8%', 0, 0, 0),
    },
    secImg: {
      width: 30,
      height: 30,
    },
    secImgQuery: {
      width: 35,
      height: 30,
      ...margin(0, -5, 0, 0),
    },
    backImg: {
      height: 650,
      width: '100%',
      flex: 1,
      ...padding(0, 16, 10, 16),
      ...margin(0, '-10%', 0, 0),
    },

    // GetInTouchQuerySection -----//
    getInTouchContainer: {
      borderWidth: 1,
      width: '50%',
      justifyContent: 'flex-end',
      alignItems: 'center'
    },
    innerContainer: {
      width: '90%',
      backgroundColor: Colors.BG_DARK,
      borderWidth: 0.4,
      borderRadius: 7,
      borderColor: Colors.BORDER_CHAT,
      alignItems: 'center',
      flexDirection: 'row',
      ...padding('4.5%'),
      ...margin('1.5%'),
    },
    innerContainer1: {
      width: '100%',
      backgroundColor: Colors.FORM_BG,
      borderWidth: 0.5,
      borderRadius: 7,
      borderColor: Colors.BORDER_CHAT,
      alignItems: 'center',
      flexDirection: 'row',
      ...padding('3.5%'),
      ...margin('1.5%'),
    },
    scrolltalk2Section: {
      flexDirection: 'row',
      alignItems: 'center',
      ...margin('1.5%'),
      ...padding('2.5%'),
    },
    chatText: {
      fontSize: 12,
      color: Colors.V2_Text,
      marginLeft: 12,
      fontWeight: '500',
    },
    container1: {
      ...margin('5.5%'),
      ...padding('1.5%')
    }
  });
};
export default createStyles;
