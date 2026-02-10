import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Main popup container
  certificatePopup: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Overlay container
  certificateOverlay: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    margin: 20,
    maxHeight: '90%',
    width: isTablet ? '80%' : '95%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  // Close button
  close: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 25,
    height: 25,
    borderRadius: 16,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  // Close icon
  closeIcon: {
    width: 20,
    height: 20,
  },

  // Content container
  overlayContent: {
    padding: 20,
    paddingTop: 40,
  },

  // Certificate text
  certificateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
    lineHeight: 24,
    textAlign: 'center',
  },

  // View more link
  headingAnchor: {
    fontSize: 16,
    color: '#007bff',
    textDecorationLine: 'underline',
    fontWeight: '600',
  },

  // Certificate image container
  certificateImageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },

  // Certificate image
  certificateImage: {
    width: '100%',
    height: isTablet ? 400 : 300,
    borderRadius: 6,
  },

  // Loading state
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  loadingText: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 8,
  },

  // Error state
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  errorText: {
    fontSize: 14,
    color: '#dc3545',
    textAlign: 'center',
  },

  // Retry button
  retryButton: {
    backgroundColor: '#007bff',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 12,
  },

  retryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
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
    transform: [{ translateY: 20 }],
  },

  // Modal variants
  modalSmall: {
    width: '80%',
    maxHeight: '70%',
  },

  modalMedium: {
    width: '90%',
    maxHeight: '80%',
  },

  modalLarge: {
    width: '95%',
    maxHeight: '90%',
  },

  // Content variants
  contentCompact: {
    padding: 16,
    paddingTop: 36,
  },

  contentSpaced: {
    padding: 24,
    paddingTop: 44,
  },

  contentLarge: {
    padding: 32,
    paddingTop: 52,
  },

  // Text variants
  textSmall: {
    fontSize: 14,
  },

  textMedium: {
    fontSize: 16,
  },

  textLarge: {
    fontSize: 18,
  },

  // Image variants
  imageSmall: {
    height: 200,
  },

  imageMedium: {
    height: 300,
  },

  imageLarge: {
    height: 400,
  },

  // Close button variants
  closeSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },

  closeMedium: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },

  closeLarge: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },

  // Responsive styles
  tabletContainer: {
    width: '80%',
    maxHeight: '85%',
  },

  mobileContainer: {
    width: '95%',
    maxHeight: '90%',
  },

  // Shadow variants
  shadowSmall: {
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  shadowMedium: {
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  shadowLarge: {
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
  },

  // Border variants
  borderRounded: {
    borderRadius: 12,
  },

  borderRoundedLarge: {
    borderRadius: 16,
  },

  borderRoundedSmall: {
    borderRadius: 8,
  },

  // Background variants
  backgroundLight: {
    backgroundColor: '#ffffff',
  },

  backgroundDark: {
    backgroundColor: '#343a40',
  },

  backgroundGray: {
    backgroundColor: '#f8f9fa',
  },

  // Text color variants
  textLight: {
    color: '#ffffff',
  },

  textDark: {
    color: '#333333',
  },

  textGray: {
    color: '#6c757d',
  },

  textPrimary: {
    color: '#007bff',
  },

  textSecondary: {
    color: '#6c757d',
  },

  textSuccess: {
    color: '#28a745',
  },

  textDanger: {
    color: '#dc3545',
  },

  textWarning: {
    color: '#ffc107',
  },

  textInfo: {
    color: '#17a2b8',
  },

  // Link styles
  linkDefault: {
    color: '#007bff',
    textDecorationLine: 'underline',
  },

  linkHover: {
    color: '#0056b3',
  },

  linkVisited: {
    color: '#6f42c1',
  },

  // Button styles
  buttonPrimary: {
    backgroundColor: '#007bff',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  buttonSecondary: {
    backgroundColor: '#6c757d',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  buttonSuccess: {
    backgroundColor: '#28a745',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  buttonDanger: {
    backgroundColor: '#dc3545',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },

  // Spacing variants
  spacingSmall: {
    margin: 10,
    padding: 16,
  },

  spacingMedium: {
    margin: 20,
    padding: 20,
  },

  spacingLarge: {
    margin: 30,
    padding: 24,
  },

  // Flex variants
  flexCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  flexStart: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },

  flexEnd: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },

  flexBetween: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  flexAround: {
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  // Position variants
  positionAbsolute: {
    position: 'absolute',
  },

  positionRelative: {
    position: 'relative',
  },

  // Z-index variants
  zIndexLow: {
    zIndex: 1,
  },

  zIndexMedium: {
    zIndex: 5,
  },

  zIndexHigh: {
    zIndex: 10,
  },

  zIndexHighest: {
    zIndex: 999,
  },
});

export default styles;
