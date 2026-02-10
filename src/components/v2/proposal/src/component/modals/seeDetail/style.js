import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: '#00000099',
      justifyContent: 'flex-end',
    },
    backdrop: {
      flex: 1,
    },
    modalContainer: {
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      padding: 16,
      maxHeight: '90%',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    headerText: {
      fontSize: 18,
      fontWeight: '600',
      color: Colors.TEXT_PRIMARY,
    },
    closeIconColor: Colors.TEXT_SECONDARY,
    body: {
      marginBottom: 16,
    },
    card: {
      backgroundColor: Colors.BG_LIGHT,
      padding: 12,
      borderRadius: 8,
      marginBottom: 12,
    },
    memberHeading: {
      fontSize: 14,
      fontWeight: '500',
      marginBottom: 6,
      color: Colors.TEXT_PRIMARY,
    },
    memberHighlight: {
      fontWeight: 'bold',
      color: Colors.TEXT_PRIMARY,
    },
    cardHeader: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: 8,
    },
    cardLabel: {
      fontWeight: '500',
      color: Colors.TEXT_SECONDARY,
    },
    cardValue: {
      marginLeft: 4,
      color: Colors.BLACK,
    },
    cardLabelWithMargin: {
      fontWeight: '500',
      color: Colors.TEXT_SECONDARY,
      marginLeft: 10,
    },
    section: {
      marginTop: 6,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderTopWidth: 1,
      borderTopColor: Colors.BORDER_LIGHT,
      paddingTop: 10,
    },
    footerLabel: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.TEXT_PRIMARY,
    },
    footerAmount: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.TEXT_PRIMARY,
    },
  });
}
export default createStyles;
