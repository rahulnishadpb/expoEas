import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Overlay wrap
  overlayWrap: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  // Display table
  displayTable: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Overlay content area
  overlayContentArea: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    width: '100%',
    maxWidth: 500,
    maxHeight: '90%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  // Popup container
  popupContainer: {
    padding: 24,
    position: 'relative',
  },

  // Close button
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  closeButtonText: {
    fontSize: 20,
    color: '#6c757d',
    fontWeight: 'bold',
  },

  // Header section
  headerSection: {
    marginBottom: 24,
  },

  headingContainer: {
    width: '100%',
  },

  popupTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    lineHeight: 24,
  },

  popupSubtitle: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
  },

  // Frequency options
  frequencyOptions: {
    maxHeight: 200,
    marginBottom: 24,
  },

  frequencyOption: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  frequencyOptionSelected: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  frequencyOptionText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  frequencyOptionTextSelected: {
    color: '#007bff',
    fontWeight: '600',
  },

  // Proceed button container
  proceedButtonContainer: {
    alignItems: 'center',
  },

  proceedButton: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },

  proceedButtonDisabled: {
    backgroundColor: '#e9ecef',
    elevation: 0,
    shadowOpacity: 0,
  },

  proceedButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  proceedButtonTextDisabled: {
    color: '#6c757d',
  },

  // Size variants
  small: {
    maxWidth: 400,
    padding: 16,
  },

  smallPopupTitle: {
    fontSize: 16,
  },

  smallPopupSubtitle: {
    fontSize: 12,
  },

  smallFrequencyOptionText: {
    fontSize: 14,
  },

  smallProceedButtonText: {
    fontSize: 14,
  },

  medium: {
    maxWidth: 500,
    padding: 24,
  },

  mediumPopupTitle: {
    fontSize: 18,
  },

  mediumPopupSubtitle: {
    fontSize: 14,
  },

  mediumFrequencyOptionText: {
    fontSize: 16,
  },

  mediumProceedButtonText: {
    fontSize: 16,
  },

  large: {
    maxWidth: 600,
    padding: 32,
  },

  largePopupTitle: {
    fontSize: 20,
  },

  largePopupSubtitle: {
    fontSize: 16,
  },

  largeFrequencyOptionText: {
    fontSize: 18,
  },

  largeProceedButtonText: {
    fontSize: 18,
  },

  // Color variants
  primary: {
    borderColor: '#007bff',
  },

  primaryFrequencyOptionSelected: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  primaryFrequencyOptionTextSelected: {
    color: '#007bff',
  },

  primaryProceedButton: {
    backgroundColor: '#007bff',
  },

  secondary: {
    borderColor: '#6c757d',
  },

  secondaryFrequencyOptionSelected: {
    backgroundColor: '#f8f9fa',
    borderColor: '#6c757d',
  },

  secondaryFrequencyOptionTextSelected: {
    color: '#6c757d',
  },

  secondaryProceedButton: {
    backgroundColor: '#6c757d',
  },

  success: {
    borderColor: '#28a745',
  },

  successFrequencyOptionSelected: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  successFrequencyOptionTextSelected: {
    color: '#28a745',
  },

  successProceedButton: {
    backgroundColor: '#28a745',
  },

  danger: {
    borderColor: '#dc3545',
  },

  dangerFrequencyOptionSelected: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },

  dangerFrequencyOptionTextSelected: {
    color: '#dc3545',
  },

  dangerProceedButton: {
    backgroundColor: '#dc3545',
  },

  warning: {
    borderColor: '#ffc107',
  },

  warningFrequencyOptionSelected: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  warningFrequencyOptionTextSelected: {
    color: '#ffc107',
  },

  warningProceedButton: {
    backgroundColor: '#ffc107',
  },

  info: {
    borderColor: '#17a2b8',
  },

  infoFrequencyOptionSelected: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  infoFrequencyOptionTextSelected: {
    color: '#17a2b8',
  },

  infoProceedButton: {
    backgroundColor: '#17a2b8',
  },

  // State variants
  active: {
    borderColor: '#007bff',
  },

  inactive: {
    borderColor: '#e9ecef',
  },

  disabled: {
    opacity: 0.5,
  },

  selected: {
    borderColor: '#28a745',
  },

  // Layout variants
  horizontal: {
    flexDirection: 'row',
  },

  vertical: {
    flexDirection: 'column',
  },

  // Spacing variants
  spacingSmall: {
    padding: 16,
  },

  spacingMedium: {
    padding: 24,
  },

  spacingLarge: {
    padding: 32,
  },

  // Typography variants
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

  textBold: {
    fontWeight: 'bold',
  },

  textNormal: {
    fontWeight: 'normal',
  },

  textLight: {
    fontWeight: '300',
  },

  // Border variants
  borderRounded: {
    borderRadius: 8,
  },

  borderRoundedLarge: {
    borderRadius: 12,
  },

  borderRoundedSmall: {
    borderRadius: 4,
  },

  borderRoundedPill: {
    borderRadius: 20,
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
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  shadowLarge: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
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

  // Width variants
  widthFull: {
    width: '100%',
  },

  widthHalf: {
    width: '50%',
  },

  widthThird: {
    width: '33.333%',
  },

  widthQuarter: {
    width: '25%',
  },

  // Height variants
  heightAuto: {
    height: 'auto',
  },

  heightFull: {
    height: '100%',
  },

  heightHalf: {
    height: '50%',
  },

  // Opacity variants
  opacityLow: {
    opacity: 0.3,
  },

  opacityMedium: {
    opacity: 0.6,
  },

  opacityHigh: {
    opacity: 0.9,
  },

  // Custom styles for specific states
  checkedState: {
    borderColor: '#007bff',
  },

  uncheckedState: {
    borderColor: '#e9ecef',
  },

  // Loading state
  loading: {
    opacity: 0.6,
  },

  // Error state
  error: {
    borderColor: '#dc3545',
  },

  // Success state
  success: {
    borderColor: '#28a745',
  },

  // Warning state
  warning: {
    borderColor: '#ffc107',
  },

  // Info state
  info: {
    borderColor: '#17a2b8',
  },

  // Responsive design
  responsive: {
    ...(isTablet ? {
      maxWidth: 600,
      padding: 32,
      popupTitle: {
        fontSize: 20,
      },
      popupSubtitle: {
        fontSize: 16,
      },
      frequencyOptionText: {
        fontSize: 18,
      },
      proceedButtonText: {
        fontSize: 18,
      },
    } : {
      maxWidth: width - 40,
      padding: 24,
      popupTitle: {
        fontSize: 18,
      },
      popupSubtitle: {
        fontSize: 14,
      },
      frequencyOptionText: {
        fontSize: 16,
      },
      proceedButtonText: {
        fontSize: 16,
      },
    }),
  },

  // Tablet styles
  tablet: {
    maxWidth: 600,
    padding: 32,
  },

  tabletPopupTitle: {
    fontSize: 20,
  },

  tabletPopupSubtitle: {
    fontSize: 16,
  },

  tabletFrequencyOptionText: {
    fontSize: 18,
  },

  tabletProceedButtonText: {
    fontSize: 18,
  },

  // Mobile styles
  mobile: {
    maxWidth: width - 40,
    padding: 24,
  },

  mobilePopupTitle: {
    fontSize: 18,
  },

  mobilePopupSubtitle: {
    fontSize: 14,
  },

  mobileFrequencyOptionText: {
    fontSize: 16,
  },

  mobileProceedButtonText: {
    fontSize: 16,
  },

  // Animation styles
  pressable: {
    transform: [{ scale: 1 }],
  },

  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.8,
  },

  // Accessibility
  accessible: {
    minHeight: 44,
    minWidth: 44,
  },

  // High contrast
  highContrast: {
    borderWidth: 2,
    borderColor: '#000000',
  },

  // Focus styles
  focused: {
    borderColor: '#007bff',
    borderWidth: 2,
  },

  // Hover styles (for web compatibility)
  hover: {
    backgroundColor: '#f8f9fa',
  },

  // Press styles
  press: {
    backgroundColor: '#e9ecef',
    transform: [{ scale: 0.98 }],
  },

  // Disabled styles
  disabled: {
    opacity: 0.5,
  },

  // Selected styles
  selected: {
    borderColor: '#28a745',
  },

  // Active styles
  active: {
    borderColor: '#007bff',
  },

  // Inactive styles
  inactive: {
    borderColor: '#e9ecef',
  },

  // Text color variants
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
  backgroundLight: {
    backgroundColor: '#ffffff',
  },

  backgroundDark: {
    backgroundColor: '#343a40',
  },

  backgroundGray: {
    backgroundColor: '#f8f9fa',
  },

  backgroundPrimary: {
    backgroundColor: '#e3f2fd',
  },

  backgroundSecondary: {
    backgroundColor: '#f8f9fa',
  },

  backgroundSuccess: {
    backgroundColor: '#d4edda',
  },

  backgroundDanger: {
    backgroundColor: '#f8d7da',
  },

  backgroundWarning: {
    backgroundColor: '#fff3cd',
  },

  backgroundInfo: {
    backgroundColor: '#d1ecf1',
  },

  // Position variants
  positionRelative: {
    position: 'relative',
  },

  positionAbsolute: {
    position: 'absolute',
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

  // Payment frequency specific styles
  paymentFrequencyHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  paymentFrequencyHighlightTitle: {
    color: '#856404',
  },

  paymentFrequencyHighlightSubtitle: {
    color: '#856404',
  },

  // Popup specific styles
  popupHighlight: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  popupHighlightTitle: {
    color: '#155724',
  },

  popupHighlightSubtitle: {
    color: '#155724',
  },

  // Frequency specific styles
  frequencyHighlight: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  frequencyHighlightText: {
    color: '#0c5460',
  },

  // Options specific styles
  optionsHighlight: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  optionsHighlightText: {
    color: '#004085',
  },

  // Button specific styles
  buttonHighlight: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },

  buttonHighlightText: {
    color: '#721c24',
  },

  // Container specific styles
  containerHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
    borderWidth: 2,
  },

  containerNormal: {
    backgroundColor: '#ffffff',
    borderColor: '#e9ecef',
    borderWidth: 1,
  },

  // Area specific styles
  areaHighlight: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
    borderWidth: 2,
  },

  areaNormal: {
    backgroundColor: '#f8f9fa',
    borderColor: '#e9ecef',
    borderWidth: 1,
  },

  // Overlay specific styles
  overlayHighlight: {
    backgroundColor: 'rgba(255, 193, 7, 0.5)',
  },

  overlayNormal: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },

  // Content specific styles
  contentHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  contentNormal: {
    backgroundColor: '#ffffff',
    borderColor: '#e9ecef',
  },

  // Table specific styles
  tableHighlight: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  tableNormal: {
    backgroundColor: '#f8f9fa',
    borderColor: '#e9ecef',
  },
});

export default styles;
