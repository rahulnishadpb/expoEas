import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main badge container
  blockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // marginVertical: 4,
  },

  // Base badge style
  badge: {
    paddingHorizontal: 15,
    paddingVertical: 4,
    borderTopRightRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 24,
    position: 'relative',
    right: -1,
    top: -2,
  },

  // Badge text
  badgeText: {
    fontSize: 11,
    color: '#005248',
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: undefined, // normal line height
    maxWidth: 180,
  },

  // Badge class variants
  'badge--green': {
    backgroundColor: '#d4edda',
    borderWidth: 1,
    borderColor: '#c3e6cb',
  },
  'badge--green-text': {
    color: '#155724',
  },

  'badge--red': {
    backgroundColor: '#f8d7da',
    borderWidth: 1,
    borderColor: '#f5c6cb',
  },
  'badge--red-text': {
    color: '#721c24',
  },

  'badge--blue': {
    backgroundColor: '#d1ecf1',
    borderWidth: 1,
    borderColor: '#bee5eb',
  },
  'badge--blue-text': {
    color: '#0c5460',
  },

  'badge--yellow': {
    backgroundColor: '#fff3cd',
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  'badge--yellow-text': {
    color: '#856404',
  },

  'badge--purple': {
    backgroundColor: '#e2e3f1',
    borderWidth: 1,
    borderColor: '#d1d3e2',
  },
  'badge--purple-text': {
    color: '#4a4a6a',
  },

  'badge--orange': {
    backgroundColor: '#ffeaa7',
    borderWidth: 1,
    borderColor: '#fdcb6e',
  },
  'badge--orange-text': {
    color: '#d63031',
  },

  'badge--gray': {
    backgroundColor: '#e9ecef',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  'badge--gray-text': {
    color: '#495057',
  },

  // Alternative color schemes
  primary: {
    backgroundColor: '#007bff',
    borderWidth: 1,
    borderColor: '#007bff',
  },
  primaryText: {
    color: '#ffffff',
  },

  secondary: {
    backgroundColor: '#6c757d',
    borderWidth: 1,
    borderColor: '#6c757d',
  },
  secondaryText: {
    color: '#ffffff',
  },

  success: {
    backgroundColor: '#28a745',
    borderWidth: 1,
    borderColor: '#28a745',
  },
  successText: {
    color: '#ffffff',
  },

  danger: {
    backgroundColor: '#dc3545',
    borderWidth: 1,
    borderColor: '#dc3545',
  },
  dangerText: {
    color: '#ffffff',
  },

  warning: {
    backgroundColor: '#ffc107',
    borderWidth: 1,
    borderColor: '#ffc107',
  },
  warningText: {
    color: '#212529',
  },

  info: {
    backgroundColor: '#17a2b8',
    borderWidth: 1,
    borderColor: '#17a2b8',
  },
  infoText: {
    color: '#ffffff',
  },

  light: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#f8f9fa',
  },
  lightText: {
    color: '#212529',
  },

  dark: {
    backgroundColor: '#343a40',
    borderWidth: 1,
    borderColor: '#343a40',
  },
  darkText: {
    color: '#ffffff',
  },

  // Outline variants
  outlinePrimary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007bff',
  },
  outlinePrimaryText: {
    color: '#007bff',
  },

  outlineSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#6c757d',
  },
  outlineSecondaryText: {
    color: '#6c757d',
  },

  outlineSuccess: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#28a745',
  },
  outlineSuccessText: {
    color: '#28a745',
  },

  outlineDanger: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#dc3545',
  },
  outlineDangerText: {
    color: '#dc3545',
  },

  // Size variants
  small: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    minHeight: 24,
  },
  smallText: {
    fontSize: 10,
  },

  medium: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    minHeight: 32,
  },
  mediumText: {
    fontSize: 12,
  },

  large: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 40,
  },
  largeText: {
    fontSize: 14,
  },

  // Shape variants
  rounded: {
    borderRadius: 20,
  },
  roundedSmall: {
    borderRadius: 4,
  },
  roundedLarge: {
    borderRadius: 24,
  },
  square: {
    borderRadius: 4,
  },
  circle: {
    borderRadius: 50,
    width: 32,
    height: 32,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },

  // Position variants
  top: {
    position: 'absolute',
    top: -8,
    right: -8,
    zIndex: 1,
  },
  bottom: {
    position: 'absolute',
    bottom: -8,
    right: -8,
    zIndex: 1,
  },
  left: {
    position: 'absolute',
    left: -8,
    top: -8,
    zIndex: 1,
  },
  right: {
    position: 'absolute',
    right: -8,
    top: -8,
    zIndex: 1,
  },

  // Animation variants
  pulse: {
    // Note: Animation would need to be implemented with Animated API
  },
  bounce: {
    // Note: Animation would need to be implemented with Animated API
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
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  paddingMedium: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  paddingLarge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  // Disabled state
  disabled: {
    opacity: 0.6,
  },
  disabledText: {
    color: '#6c757d',
  },

  // Loading state
  loading: {
    opacity: 0.7,
  },
});

export default styles;
