import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';

export default function createStyles() {
  const Colors = getColors();

  return StyleSheet.create({
    accordion: {
      marginTop: 25,
      width: '100%',
    },
    accordionHeaderWrapper: {
      paddingRight: 20,
    },
    accordionHeader: {
      paddingVertical: 8,
    },
    headerTextWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    label: {
      fontSize: 13,
      color: Colors.GRAY5,
      lineHeight: 16,
      fontWeight: '400',
    },
    icon: {
      marginLeft: 8,
    },
    iconColor: Colors.TEXT_PRIMARY,
    faqGrid: {
      backgroundColor: Colors.BLUE11,
      borderColor: Colors.BORDER2,
      borderWidth: 1,
      borderRadius: 8,
      marginTop: 20,
      paddingHorizontal: 20,
      paddingVertical: 15,
    },
    htmlContent: {
      fontSize: 12,
      color: Colors.GRAY5,
      lineHeight: 24,
    },
  });
}

