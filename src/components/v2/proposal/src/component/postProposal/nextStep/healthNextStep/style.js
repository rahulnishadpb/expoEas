import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      // backgroundColor: '#F5F5F5',
      // padding: ,
      // minHeight: '100%',
      paddingTop: 16,
    },
    cardNextContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 8,
      padding: 4,
      marginBottom: 16,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cardNextTitle: {
      // flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      // marginBottom: 20,
    },
    nextStepsTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.TEXT_PRIMARY,
    },
    downArrow: {
      width: 20,
      height: 20,
    },
    downArrowColor: Colors.BLACK,
    cardNextItems: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 16,
      paddingLeft: 8,
    },
    verificationIcon: {
      width: 24,
      height: 24,
      marginRight: 12,
      marginTop: 2,
    },
    policyIcon: {
      width: 24,
      height: 24,
      marginRight: 12,
      marginTop: 2,
    },
    viewPolicyIcon: {
      width: 24,
      height: 24,
      marginRight: 12,
      marginTop: 2,
    },
    delayIcon: {
      width: 24,
      height: 24,
      marginRight: 12,
      marginTop: 2,
    },
    cardNextText: {
      flex: 1,
      fontSize: 12,
      color: Colors.TEXT_PRIMARY,
      lineHeight: 20,
    },
    myAccountLink: {
      color: Colors.BLUE1,
      fontWeight: 'bold',
      fontSize: 12,
    },
    italicText: {
      fontStyle: 'italic',
    },
    smallListText: {
      marginTop: 8,
      paddingLeft: 16,
    },
    bulletPoint: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: Colors.TEXT_PRIMARY,
      marginRight: 8,
      marginTop: 7,
    },
    smallListTextContent: {
      flex: 1,
      fontSize: 12,
      color: Colors.TEXT_PRIMARY,
      lineHeight: 20,
    },
    policybazaarTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.TEXT_PRIMARY,
      marginBottom: 16,
    },
    cardQueryContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 8,
      padding: 12,
      marginBottom: 16,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cardQueryFlex: {
      // flexDirection: 'row',
      // justifyContent: 'space-between',
      // flexWrap: 'wrap',
    },
    cardQueryInner: {
      // backgroundColor: 'red',
      flex: 1,
      // width: '30%',
      marginBottom: 16,
    },
    cardQueryInnerItems: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    cardQueryLogo: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: '#E8F4FD',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    whatsappLogo: {
      backgroundColor: '#25D366',
    },
    phoneLogo: {
      backgroundColor: '#E0E0E0',
    },
    queryLogo: {
      backgroundColor: '#E0E0E0',
    },
    cardQueryDetails: {
      flex: 1,
    },
    cardQueryTitle: {
      marginBottom: 4,
    },
    cardQueryTitleText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.TEXT_PRIMARY,
    },
    cardQuerySubTitle: {
      marginBottom: 4,
    },
    cardQuerySubTitleText: {
      fontSize: 12,
      color: Colors.BLUE1,
    },
    noteContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 8,
      padding: 20,
      marginBottom: 16,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    noteText: {
      fontSize: 12,
      color: Colors.TEXT_PRIMARY,
      lineHeight: 20,
    },
    cardNetworkContainer: {
      backgroundColor: Colors.BG_LIGHT,
      borderRadius: 8,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: Colors.BORDER_LIGHT,
    },
    cardNetworkContainerInner: {
      marginBottom: 12,
    },
    cardNetworkContainerInnerLast: {
      marginBottom: 0,
    },
    cardNetworkTitle: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    cardNetworkTitleText: {
      fontSize: 12,
      color: Colors.TEXT_PRIMARY,
    },
    cardNetworkTitleTextBold: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.TEXT_PRIMARY,
    },
    cardNetworkTitleTextLink: {
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.BLUE1,
    },
    separatorLine: {
      height: 1,
      backgroundColor: Colors.BORDER_LIGHT,
      marginVertical: 8,
    },
    cardMobileApp: {
      backgroundColor: Colors.WHITE,
      borderRadius: 8,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    mobileAppIcon: {
      width: 46,
      height: 46,
      marginRight: 16,
    },
    cardAppTitle: {
      flex: 1,
    },
    appTitleText: {
      fontSize: 12,
      color: '#8060B0',
      fontWeight: 'bold',
    },
    appDescriptionText: {
      fontSize: 12,
      color: Colors.TEXT_SECONDARY,
      lineHeight: 20,
    },
    downloadButton: {
      backgroundColor: 'transparent',
      paddingVertical: 0,
      paddingHorizontal: 0,
    },
    downloadButtonText: {
      fontSize: 12,
      color: Colors.BLUE1,
      fontWeight: 'bold',
    },
    flexOne: {
      flex: 1,
    },
    iconSize: {
      width: 20,
      height: 20,
    },
    whatsappIconColor: '#25D366',
    phoneIconColor: Colors.BLACK,
    helpIconColor: Colors.BLACK,
  });
};
export default createStyles;
