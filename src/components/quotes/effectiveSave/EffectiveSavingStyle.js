import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Modal overlay
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  // Limited pay popup
  limitedPayPopup: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    width: '100%',
    maxWidth: 600,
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

  // Title section
  title: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },

  left: {
    flex: 1,
    marginRight: 16,
  },

  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },

  subtitleText: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
  },

  imgWrap: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
  },

  providerLogo: {
    width: 50,
    height: 50,
  },

  // Limited pay area
  limitedPayArea: {
    flex: 1,
    padding: 20,
  },

  // Limited pay detail
  limitedPayDetail: {
    marginBottom: 20,
  },

  // Table header
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 8,
  },

  headerText: {
    flex: 1,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#495057',
    textAlign: 'center',
  },

  // Table row
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },

  cellText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },

  operatorText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6c757d',
    marginHorizontal: 8,
  },

  totalText: {
    fontWeight: 'bold',
    color: '#333',
  },

  // Final price container
  finalPriceContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 2,
    borderTopColor: '#e9ecef',
  },

  finalPrice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    marginBottom: 8,
  },

  finalPriceLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

  finalPriceValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  redText: {
    color: '#dc3545',
  },

  greenText: {
    color: '#28a745',
  },

  // Button area
  btnArea: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },

  cancelButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#6c757d',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelButtonText: {
    fontSize: 16,
    color: '#6c757d',
    fontWeight: '600',
  },

  proceedButton: {
    flex: 1,
    backgroundColor: '#007bff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  proceedButtonText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
  },

  // Loading overlay
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },

  loadingText: {
    fontSize: 16,
    color: '#6c757d',
    fontWeight: '500',
  },

  // Size variants
  small: {
    maxWidth: 400,
    padding: 16,
  },

  smallTitle: {
    fontSize: 16,
  },

  smallTitleText: {
    fontSize: 18,
  },

  smallSubtitleText: {
    fontSize: 12,
  },

  smallCellText: {
    fontSize: 12,
  },

  smallHeaderText: {
    fontSize: 10,
  },

  medium: {
    maxWidth: 500,
    padding: 20,
  },

  mediumTitle: {
    fontSize: 18,
  },

  mediumTitleText: {
    fontSize: 20,
  },

  mediumSubtitleText: {
    fontSize: 14,
  },

  mediumCellText: {
    fontSize: 14,
  },

  mediumHeaderText: {
    fontSize: 12,
  },

  large: {
    maxWidth: 600,
    padding: 24,
  },

  largeTitle: {
    fontSize: 20,
  },

  largeTitleText: {
    fontSize: 22,
  },

  largeSubtitleText: {
    fontSize: 16,
  },

  largeCellText: {
    fontSize: 16,
  },

  largeHeaderText: {
    fontSize: 14,
  },

  // Color variants
  primary: {
    borderColor: '#007bff',
  },

  primaryTitleText: {
    color: '#007bff',
  },

  primaryProceedButton: {
    backgroundColor: '#007bff',
  },

  secondary: {
    borderColor: '#6c757d',
  },

  secondaryTitleText: {
    color: '#6c757d',
  },

  secondaryProceedButton: {
    backgroundColor: '#6c757d',
  },

  success: {
    borderColor: '#28a745',
  },

  successTitleText: {
    color: '#28a745',
  },

  successProceedButton: {
    backgroundColor: '#28a745',
  },

  danger: {
    borderColor: '#dc3545',
  },

  dangerTitleText: {
    color: '#dc3545',
  },

  dangerProceedButton: {
    backgroundColor: '#dc3545',
  },

  warning: {
    borderColor: '#ffc107',
  },

  warningTitleText: {
    color: '#ffc107',
  },

  warningProceedButton: {
    backgroundColor: '#ffc107',
  },

  info: {
    borderColor: '#17a2b8',
  },

  infoTitleText: {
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
    padding: 20,
  },

  spacingLarge: {
    padding: 24,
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
      maxWidth: 700,
      padding: 24,
      titleText: {
        fontSize: 22,
      },
      subtitleText: {
        fontSize: 16,
      },
      cellText: {
        fontSize: 16,
      },
      headerText: {
        fontSize: 14,
      },
    } : {
      maxWidth: width - 40,
      padding: 20,
      titleText: {
        fontSize: 20,
      },
      subtitleText: {
        fontSize: 14,
      },
      cellText: {
        fontSize: 14,
      },
      headerText: {
        fontSize: 12,
      },
    }),
  },

  // Tablet styles
  tablet: {
    maxWidth: 700,
    padding: 24,
  },

  tabletTitleText: {
    fontSize: 22,
  },

  tabletSubtitleText: {
    fontSize: 16,
  },

  tabletCellText: {
    fontSize: 16,
  },

  tabletHeaderText: {
    fontSize: 14,
  },

  // Mobile styles
  mobile: {
    maxWidth: width - 40,
    padding: 20,
  },

  mobileTitleText: {
    fontSize: 20,
  },

  mobileSubtitleText: {
    fontSize: 14,
  },

  mobileCellText: {
    fontSize: 14,
  },

  mobileHeaderText: {
    fontSize: 12,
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

  // Limited pay specific styles
  limitedPayHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  limitedPayHighlightTitle: {
    color: '#856404',
  },

  limitedPayHighlightSubtitle: {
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

  // Detail specific styles
  detailHighlight: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  detailHighlightTitle: {
    color: '#0c5460',
  },

  detailHighlightSubtitle: {
    color: '#0c5460',
  },

  // Button specific styles
  buttonHighlight: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  buttonHighlightText: {
    color: '#004085',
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
});

export default styles;
