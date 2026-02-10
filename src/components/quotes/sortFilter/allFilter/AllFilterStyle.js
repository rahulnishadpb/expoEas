import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    filterComponent: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#E5E5E5', // var(--border-color-c2)
      borderRadius: 6,
      paddingHorizontal: 15,
      paddingVertical: 14,
      backgroundColor: '#F8F9FA', // var(--typo-bg-color-3)
      position: 'relative',
    },
    icon: {
      width: 13,
      height: 12,
      marginRight: 10,
    },
    filterText: {
      fontSize: 14,
      lineHeight: 14,
      fontWeight: '500',
      color: '#333333', // var(--typo-text-color-11)
      flex: 1,
    },
    badgeNum: {
      backgroundColor: '#007AFF', // var(--typo-color-bright-blue)
      position: 'absolute',
      top: -8,
      right: 2,
      borderRadius: 100,
      width: 16,
      height: 16,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.4,
      shadowRadius: 4,
      elevation: 4, // For Android shadow
    },
    badgeText: {
      color: '#FFFFFF', // var(--typo-color-white)
      fontSize: 8,
      fontWeight: '500',
    },
  });
  