import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Base button styles
  btnCss: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    minHeight: 44, // Minimum touch target size
  },

  // Button text
  btnCssText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginHorizontal: 8,
    flex: 1,
    textAlign: 'center',
  },
  // Plan Action Bar text style
  'btn--color-2Text': {
    color: '#0065ff',
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 11,
    marginRight: 6,
    marginHorizontal: 0,
    flex: 0,
    textAlign: 'left',
  },

  // Button icon
  buttonIcon: {
    width: 10,
    height: 12,
    marginRight: 8,
  },

  // Circle arrow container
  circleArrow: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  // Arrow inner element
  arrowInner: {
    width: 6,
    height: 6,
    backgroundColor: '#666',
    borderRadius: 3,
  },

  // Chevron icon for Plan Action Bar style
  chevronIcon: {
    color: '#0065ff',
    fontSize: 12,
    fontWeight: '600',
  },

  // Button variants based on buttonName prop
  primary: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  primaryText: {
    color: '#ffffff',
  },

  secondary: {
    backgroundColor: '#6c757d',
    borderColor: '#6c757d',
  },
  secondaryText: {
    color: '#ffffff',
  },

  success: {
    backgroundColor: '#28a745',
    borderColor: '#28a745',
  },
  successText: {
    color: '#ffffff',
  },

  danger: {
    backgroundColor: '#dc3545',
    borderColor: '#dc3545',
  },
  dangerText: {
    color: '#ffffff',
  },

  warning: {
    backgroundColor: '#ffc107',
    borderColor: '#ffc107',
  },
  warningText: {
    color: '#212529',
  },

  info: {
    backgroundColor: '#17a2b8',
    borderColor: '#17a2b8',
  },
  infoText: {
    color: '#ffffff',
  },

  light: {
    backgroundColor: '#f8f9fa',
    borderColor: '#f8f9fa',
  },
  lightText: {
    color: '#212529',
  },

  dark: {
    backgroundColor: '#343a40',
    borderColor: '#343a40',
  },
  darkText: {
    color: '#ffffff',
  },

  // Outline variants
  outlinePrimary: {
    backgroundColor: 'transparent',
    borderColor: '#007bff',
    borderWidth: 2,
  },
  outlinePrimaryText: {
    color: '#007bff',
  },

  outlineSecondary: {
    backgroundColor: 'transparent',
    borderColor: '#6c757d',
    borderWidth: 2,
  },
  outlineSecondaryText: {
    color: '#6c757d',
  },

  // Size variants
  small: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 36,
  },
  smallText: {
    fontSize: 12,
  },

  large: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    minHeight: 52,
  },
  largeText: {
    fontSize: 16,
  },

  // Disabled state
  disabled: {
    backgroundColor: '#e9ecef',
    borderColor: '#e9ecef',
    opacity: 0.6,
  },
  disabledText: {
    color: '#6c757d',
  },

  // Loading state
  loading: {
    opacity: 0.7,
  },

  // Full width
  fullWidth: {
    width: '100%',
  },

  // Icon only button
  iconOnly: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    minWidth: 44,
  },

  // Plan Action Bar style for Plan Details button
  'btn--color-2': {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1667f80f',
    borderWidth: 1,
    borderColor: '#0e62f90f',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 5,
    flexShrink: 0,
    justifyContent: 'flex-start',
    elevation: 0,
    shadowOpacity: 0,
  },
  'width--details': {
    // Additional style if needed
  },
});

export default styles;
