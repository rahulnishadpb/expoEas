import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Main container
  container: {
    // paddingHorizontal: 16,
    // paddingVertical: 12,
  },

  // Premium button values container
  premiumBtnValues: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },

  // Button container
  buttonContainer: {
    marginVertical: 8,
  },

  // Primary button styles
  primaryButton: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Secondary button styles
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#007bff',
  },

  secondaryButtonText: {
    color: '#007bff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Disabled button styles
  disabledButton: {
    backgroundColor: '#e9ecef',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.6,
  },

  disabledButtonText: {
    color: '#6c757d',
    fontSize: 16,
    fontWeight: '600',
  },

  // Button variants
  buttonSmall: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  buttonSmallText: {
    fontSize: 14,
  },

  buttonMedium: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },

  buttonMediumText: {
    fontSize: 16,
  },

  buttonLarge: {
    paddingVertical: 16,
    paddingHorizontal: 32,
  },

  buttonLargeText: {
    fontSize: 18,
  },

  // Button states
  buttonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.8,
  },

  buttonLoading: {
    opacity: 0.7,
  },

  // Premium display styles
  premiumDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 8,
  },

  premiumLabel: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },

  premiumValue: {
    fontSize: 16,
    color: '#28a745',
    fontWeight: '600',
  },

  premiumUnit: {
    fontSize: 12,
    color: '#6c757d',
    marginLeft: 4,
  },

  // Discount display
  discountDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    backgroundColor: '#d4edda',
    borderRadius: 6,
    marginBottom: 8,
  },

  discountText: {
    fontSize: 14,
    color: '#155724',
    fontWeight: '600',
  },

  // Payment frequency filter
  paymentFrequencyContainer: {
    marginVertical: 12,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },

  paymentFrequencyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },

  // Effective saving styles
  effectiveSavingContainer: {
    marginVertical: 8,
    padding: 12,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
  },

  effectiveSavingText: {
    fontSize: 14,
    color: '#1976d2',
    fontWeight: '500',
  },

  // Save up to styles
  saveUpToContainer: {
    marginVertical: 8,
    padding: 12,
    backgroundColor: '#fff3cd',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },

  saveUpToText: {
    fontSize: 14,
    color: '#856404',
    fontWeight: '500',
  },

  // Modal overlay
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },

  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalCloseIcon: {
    fontSize: 16,
    color: '#6c757d',
  },

  // Loading states
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },

  loadingText: {
    fontSize: 14,
    color: '#6c757d',
    marginLeft: 8,
  },

  // Error states
  errorContainer: {
    padding: 12,
    backgroundColor: '#f8d7da',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#dc3545',
    marginVertical: 8,
  },

  errorText: {
    fontSize: 14,
    color: '#721c24',
    fontWeight: '500',
  },

  // Success states
  successContainer: {
    padding: 12,
    backgroundColor: '#d4edda',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#28a745',
    marginVertical: 8,
  },

  successText: {
    fontSize: 14,
    color: '#155724',
    fontWeight: '500',
  },

  // Responsive styles
  tabletContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },

  mobileContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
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
  spacingSmall: {
    marginVertical: 4,
  },

  spacingMedium: {
    marginVertical: 8,
  },

  spacingLarge: {
    marginVertical: 16,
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

  textXLarge: {
    fontSize: 18,
  },

  // Color variants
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

  textLight: {
    color: '#f8f9fa',
  },

  textDark: {
    color: '#343a40',
  },

  // Background variants
  bgPrimary: {
    backgroundColor: '#007bff',
  },

  bgSecondary: {
    backgroundColor: '#6c757d',
  },

  bgSuccess: {
    backgroundColor: '#28a745',
  },

  bgDanger: {
    backgroundColor: '#dc3545',
  },

  bgWarning: {
    backgroundColor: '#ffc107',
  },

  bgInfo: {
    backgroundColor: '#17a2b8',
  },

  bgLight: {
    backgroundColor: '#f8f9fa',
  },

  bgDark: {
    backgroundColor: '#343a40',
  },

  // Border variants
  borderPrimary: {
    borderColor: '#007bff',
  },

  borderSecondary: {
    borderColor: '#6c757d',
  },

  borderSuccess: {
    borderColor: '#28a745',
  },

  borderDanger: {
    borderColor: '#dc3545',
  },

  borderWarning: {
    borderColor: '#ffc107',
  },

  borderInfo: {
    borderColor: '#17a2b8',
  },

  borderLight: {
    borderColor: '#f8f9fa',
  },

  borderDark: {
    borderColor: '#343a40',
  },
});

export default styles;
