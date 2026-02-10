import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Main container
  container: {
    position: 'relative',
  },

  // Base button styles
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44, // Minimum touch target size
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  // Button text
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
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

  // Button variants based on className prop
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
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 36,
  },
  smallText: {
    fontSize: 14,
  },

  large: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    minHeight: 52,
  },
  largeText: {
    fontSize: 18,
  },

  // Full width
  fullWidth: {
    width: '100%',
  },

  // Rounded variants
  rounded: {
    borderRadius: 20,
  },
  roundedSmall: {
    borderRadius: 4,
  },
  roundedLarge: {
    borderRadius: 12,
  },

  // Loading state
  loading: {
    opacity: 0.7,
  },

  // Icon button
  iconButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonText: {
    marginLeft: 8,
  },

  // Floating button
  floating: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    borderRadius: 30,
    width: 60,
    height: 60,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },

  // Responsive styles
  tabletStyles: {
    button: {
      paddingHorizontal: 24,
      paddingVertical: 14,
      minHeight: 48,
    },
    buttonText: {
      fontSize: 17,
    },
  },

  mobileStyles: {
    button: {
      paddingHorizontal: 16,
      paddingVertical: 10,
      minHeight: 40,
    },
    buttonText: {
      fontSize: 15,
    },
  },

  // Modal overlay styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Full screen loader overlay
  loaderOverlay: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Animation styles
  fadeIn: {
    opacity: 1,
  },
  fadeOut: {
    opacity: 0,
  },

  slideIn: {
    transform: [{ translateY: 0 }],
  },
  slideOut: {
    transform: [{ translateY: 300 }],
  },

  // Plan Action Bar price button style
  priceButton: {
    backgroundColor: '#f9491f',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    minHeight: 0, // Override base button minHeight: 44
    shadowColor: '#000',
    // marginRight:12,
    marginLeft: 'auto',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#d32f2f',
    // maxWidth: 160,
  },
  priceButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    // Text ellipsis is handled via numberOfLines and ellipsizeMode props on Text component
  },

  // Authorize PB as Broker button style (btn--border-2)
  'btn--border-2': {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#dbe3e8',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  'btn--border-2Text': {
    color: '#052e5e',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },

  // InvestmentQuoteCard button style
  'investment-quote-button': {
    backgroundColor: '#f9491f',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
    borderWidth: 0,
  },
  'investment-quote-buttonText': {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },

  // Price on Request button style (default)
  'button--on-request': {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  'button--on-requestText': {
    color: '#1F2937',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },

  // Health-specific Price on Request button style
  'button--on-request-health': {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  'button--on-request-healthText': {
    color: '#1F2937',
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
  },
});

// Apply responsive styles based on screen size
const responsiveStyles = isTablet ?
  StyleSheet.flatten([styles, styles.tabletStyles]) :
  StyleSheet.flatten([styles, styles.mobileStyles]);

export default responsiveStyles;
