import getColors from '../../../utilities/Color';
import {margin, padding} from '../../../utilities/Style';
const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    homeMainContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    homeMainContainer1: {
      width: '100%',
    },
    homeThemeSection: {
      ...margin(0, '4%', 0, '4%'),
    },
    homeUserName: {
      ...margin('3%', '0%', '0%', '-1%'),
      fontSize: 20,
      fontWeight: '700',
      textAlign: 'left',
      color: Colors.V2_Text,
    },

    modalCloseSection: {...margin('2.5%')},
    halfmodalCloseSection: {...margin('5%', 0, '3%', 0), flexDirection: 'row'},
    // modalCloseSection: {...margin('20%')},
    modalCloseSectionText: {
      fontSize: 24,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      ...margin(10, 2.5),
    },
    halfmodalCloseSectionText: {
      fontSize: 17,
      fontWeight: '500',
      color: Colors.BLACK,
    },
    forInsuranceText: {
      ontSize: 12,
      color: Colors.GRAY,
    },
    halfmodalCloseSectionTextSeeAll: {
      color: Colors.BLUE_D1,
      fontSize: 14,
      fontWeight: '400',
      width: '100%',
    },
    halfmodalCloseSectionTextRecentSearchSection: {
      width: '45%',
      ...margin(8, '0%', 0, '2.5%'),
    },
    halfmodalCloseSectionTextSeeAllSection: {
      width: '38%',
      height: 25,
      ...margin(10, '5%', 0, '18%'),
    },
    blueUnderLine: {
      height: 2,
      width: '70%',
      backgroundColor: Colors.BLUE_D1,
    },
    noRecaentSearchesText: {
      fontSize: 20,
      fontWeight: '400',
      alignSelf: 'center',
      flex: 1,
      color: Colors.V2_Text,
      marginBottom: 10,
    },
    halfmodalMainSection: {
      maxHeight: '75%',
      width: '94%',
      borderRadius: 10,
      marginVertical: '40%',
      marginHorizontal: '3%',
      backgroundColor: Colors.WHITE,
    },
    cardText: {
      fontSize: 16,
      fontWeight: 'bold',
    },
    fullScreen: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    fullmodalCloseIcon: {
      height: 25,
      width: 25,
      alignSelf: 'flex-start',
      marginTop: 10,
      marginRight: 10,
    },
    magnificationSearchIcon: {
      height: 90,
      width: 90,
      alignSelf: 'center',
      marginTop: 10,
      marginBottom: 28,
    },
    halfmodalCloseIcon: {
      height: 30,
      width: 30,
      position: 'absolute',
      bottom: 5,
      right: 0,
    },
    homelogo: {
      height: 40,
      width: 40,
    },
    productNameText: {
      fontSize: 12,
      color: 'gray',
    },
    recentCardWrapper: {
      marginHorizontal: '3%',
      marginVertical: '2%',
      width: '95%',
    },
  });
};
export default createStyles;
