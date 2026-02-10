import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main container
  container: {
    flex: 1,
    flexDirection: 'column',
    marginVertical: 4,
  },

  // Items container
  itemsContainer: {
    flexDirection: 'column',
    flexWrap: 'wrap',
  },

  // Individual inclusion item
  inclusionItems: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },

  inclusionItemsLast: {
    borderBottomWidth: 0,
  },

  // Inclusion text
  inclusionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
    flex: 1,
  },

  // Block class variants
  'keyfeature--ul': {
    backgroundColor: 'transparent',
  },

  'items--keyfeature--ul': {
    flexDirection: 'column',
  },

  // Alternative block classes
  'feature--list': {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
  },

  'items--feature--list': {
    flexDirection: 'column',
  },

  'inclusion--list': {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    padding: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },

  'items--inclusion--list': {
    flexDirection: 'column',
  },

  // Size variants
  small: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  smallText: {
    fontSize: 12,
  },

  medium: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  mediumText: {
    fontSize: 14,
  },

  large: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  largeText: {
    fontSize: 16,
  },

  // Layout variants
  horizontal: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  horizontalItem: {
    width: '50%',
    paddingHorizontal: 4,
  },

  vertical: {
    flexDirection: 'column',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  gridItem: {
    width: '48%',
    marginBottom: 8,
  },

  // Color variants
  primary: {
    borderBottomColor: '#007bff',
  },
  primaryText: {
    color: '#007bff',
  },

  secondary: {
    borderBottomColor: '#6c757d',
  },
  secondaryText: {
    color: '#6c757d',
  },

  success: {
    borderBottomColor: '#28a745',
  },
  successText: {
    color: '#28a745',
  },

  danger: {
    borderBottomColor: '#dc3545',
  },
  dangerText: {
    color: '#dc3545',
  },

  warning: {
    borderBottomColor: '#ffc107',
  },
  warningText: {
    color: '#ffc107',
  },

  info: {
    borderBottomColor: '#17a2b8',
  },
  infoText: {
    color: '#17a2b8',
  },

  // Background variants
  backgroundLight: {
    backgroundColor: '#f8f9fa',
  },

  backgroundWhite: {
    backgroundColor: '#ffffff',
  },

  backgroundGray: {
    backgroundColor: '#e9ecef',
  },

  backgroundTransparent: {
    backgroundColor: 'transparent',
  },

  // Border variants
  bordered: {
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
  },

  borderRounded: {
    borderRadius: 12,
  },

  borderRoundedSmall: {
    borderRadius: 4,
  },

  borderRoundedLarge: {
    borderRadius: 16,
  },

  borderDashed: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },

  // Shadow variants
  shadowSmall: {
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  shadowMedium: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  shadowLarge: {
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  // Spacing variants
  marginSmall: {
    marginVertical: 2,
  },
  marginMedium: {
    marginVertical: 4,
  },
  marginLarge: {
    marginVertical: 8,
  },

  paddingSmall: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  paddingMedium: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  paddingLarge: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  // Text variants
  textSmall: {
    fontSize: 12,
  },
  textMedium: {
    fontSize: 14,
  },
  textLarge: {
    fontSize: 16,
  },

  textBold: {
    fontWeight: 'bold',
  },
  textNormal: {
    fontWeight: 'normal',
  },
  textLight: {
    fontWeight: '300',
  },

  // Icon variants
  withIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 16,
    height: 16,
    marginRight: 8,
  },

  // Highlight variants
  highlight: {
    backgroundColor: '#fff3cd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },

  highlightText: {
    color: '#856404',
    fontWeight: '500',
  },

  // Disabled state
  disabled: {
    opacity: 0.6,
  },

  disabledText: {
    color: '#6c757d',
  },
});

export default styles;
