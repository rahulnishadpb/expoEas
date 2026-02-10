import { StyleSheet } from 'react-native';
import getColors from '../../../../../../utilities/Color';

export default function createStyles() {
  const Colors = getColors();

  return StyleSheet.create({
    addonFootGridView: {
      padding: 16,
      backgroundColor: '#fff',
    },
    addonsWrap: {
      backgroundColor: '#fff',
      borderRadius: 12,
      paddingVertical: 12,
    },
    title: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    acrdDropHed: {
      flex: 1,
    },
    addOn: {
      justifyContent: 'center',
      alignItems: 'flex-end',
      paddingLeft: 8,
    },
    dropdownArrow: {
      transform: [{ rotate: '0deg' }],
    },
    dropdownArrowActive: {
      transform: [{ rotate: '180deg' }],
    },
    toggleBox: {
      backgroundColor: '#eaf2fb',
      borderRadius: 20,
      width: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
    },
    toggleText: {
      fontSize: 16,
      color: '#007bff',
      fontWeight: 'bold',
    },

    addonHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 8,
    },
    adDropOpen: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    countText: {
      fontWeight: 'bold',
      color: '#007bff',
      marginRight: 6,
    },
    addonLabel: {
      color: '#333',
      fontSize: 14,
      marginRight: 6,
    },
    addonTitle: {
      fontSize: 14,
      color: '#666',
      marginRight: 6,
    },
    addonAmount: {
      fontWeight: 'bold',
      color: '#002B5B',
      fontSize: 14,
    },

    addonBody: {
      marginTop: 8,
      borderTopWidth: 1,
      borderTopColor: '#eee',
      paddingTop: 8,
    },
    listItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    addonLeftText: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      flex: 1,
      marginRight: 10,
    },
    greenCheck: {
      backgroundColor: '#ebf9f2',
      borderRadius: 20,
      width: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 10,
    },
    stepText: {
      fontSize: 14,
      color: '#212529',
      flex: 1,
      flexWrap: 'wrap',
    },
    includedText: {
      color: '#333',
      fontWeight: '500',
      fontSize: 13,
      alignSelf: 'center',
    },
    wrap: {
    backgroundColor: Colors.LIGHT_BLUE,
    padding: 5,
    marginTop: 20,
    marginHorizontal: 0,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  title: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  arrowContainer: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    backgroundColor: Colors.LIGHT_BLUE,
    borderRadius: 2,
  },
  arrow: {
    transform: [{ rotate: '0deg' }],
  },
  arrowOpen: {
    transform: [{ rotate: '180deg' }],
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  count: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.DARKER_BLUE,
    marginRight: 4,
  },
  headText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.DARKER_BLUE,
    marginRight: 6,
  },
  body: {
    marginTop: 10,
    backgroundColor: Colors.LIGHT_BLUE,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingVertical: 6,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 4,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 6,
  },
  icon: {
    marginRight: 6,
  },
  leftText: {
    fontSize: 13,
    color: Colors.GRAY10,
    flexShrink: 1,
  },
  rightText: {
    fontSize: 13,
    color: Colors.GRAY10,
    textAlign: 'right',
    width: 70,
  },
  });
}
