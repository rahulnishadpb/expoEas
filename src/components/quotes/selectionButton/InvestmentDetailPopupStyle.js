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

  // Dialog outer (backdrop)
  dialogOuter: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },

  // Investment body
  invBody: {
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
    zIndex: 2,
  },

  // Investment header
  invHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },

  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },

  closeButtonText: {
    fontSize: 20,
    color: '#6c757d',
    fontWeight: 'bold',
  },

  // Investment list
  invUl: {
    flex: 1,
    padding: 20,
  },

  // Investment list item
  invLi: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  invLiLeft: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
    flex: 1,
  },

  invLiRight: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
  },

  // Investment note
  invNote: {
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },

  noteDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
  },

  noteText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#495057',
  },

  // Investment footer
  invFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },

  proceedButton: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },

  proceedButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Size variants
  small: {
    maxWidth: 400,
    padding: 16,
  },

  smallHeaderTitle: {
    fontSize: 18,
  },

  smallInvLiLeft: {
    fontSize: 12,
  },

  smallInvLiRight: {
    fontSize: 12,
  },

  smallNoteDescription: {
    fontSize: 12,
  },

  smallProceedButtonText: {
    fontSize: 14,
  },

  medium: {
    maxWidth: 500,
    padding: 20,
  },

  mediumHeaderTitle: {
    fontSize: 20,
  },

  mediumInvLiLeft: {
    fontSize: 14,
  },

  mediumInvLiRight: {
    fontSize: 14,
  },

  mediumNoteDescription: {
    fontSize: 14,
  },

  mediumProceedButtonText: {
    fontSize: 16,
  },

  large: {
    maxWidth: 600,
    padding: 24,
  },

  largeHeaderTitle: {
    fontSize: 22,
  },

  largeInvLiLeft: {
    fontSize: 16,
  },

  largeInvLiRight: {
    fontSize: 16,
  },

  largeNoteDescription: {
    fontSize: 16,
  },

  largeProceedButtonText: {
    fontSize: 18,
  },

  // Color variants
  primary: {
    borderColor: '#007bff',
  },

  primaryHeaderTitle: {
    color: '#007bff',
  },

  primaryProceedButton: {
    backgroundColor: '#007bff',
  },

  secondary: {
    borderColor: '#6c757d',
  },

  secondaryHeaderTitle: {
    color: '#6c757d',
  },

  secondaryProceedButton: {
    backgroundColor: '#6c757d',
  },

  success: {
    borderColor: '#28a745',
  },

  successHeaderTitle: {
    color: '#28a745',
  },

  successProceedButton: {
    backgroundColor: '#28a745',
  },

  danger: {
    borderColor: '#dc3545',
  },

  dangerHeaderTitle: {
    color: '#dc3545',
  },

  dangerProceedButton: {
    backgroundColor: '#dc3545',
  },

  warning: {
    borderColor: '#ffc107',
  },

  warningHeaderTitle: {
    color: '#ffc107',
  },

  warningProceedButton: {
    backgroundColor: '#ffc107',
  },

  info: {
    borderColor: '#17a2b8',
  },

  infoHeaderTitle: {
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
      maxWidth: 600,
      padding: 24,
      headerTitle: {
        fontSize: 22,
      },
      invLiLeft: {
        fontSize: 16,
      },
      invLiRight: {
        fontSize: 16,
      },
      noteDescription: {
        fontSize: 16,
      },
      proceedButtonText: {
        fontSize: 18,
      },
    } : {
      maxWidth: width - 40,
      padding: 20,
      headerTitle: {
        fontSize: 20,
      },
      invLiLeft: {
        fontSize: 14,
      },
      invLiRight: {
        fontSize: 14,
      },
      noteDescription: {
        fontSize: 14,
      },
      proceedButtonText: {
        fontSize: 16,
      },
    }),
  },

  // Tablet styles
  tablet: {
    maxWidth: 600,
    padding: 24,
  },

  tabletHeaderTitle: {
    fontSize: 22,
  },

  tabletInvLiLeft: {
    fontSize: 16,
  },

  tabletInvLiRight: {
    fontSize: 16,
  },

  tabletNoteDescription: {
    fontSize: 16,
  },

  tabletProceedButtonText: {
    fontSize: 18,
  },

  // Mobile styles
  mobile: {
    maxWidth: width - 40,
    padding: 20,
  },

  mobileHeaderTitle: {
    fontSize: 20,
  },

  mobileInvLiLeft: {
    fontSize: 14,
  },

  mobileInvLiRight: {
    fontSize: 14,
  },

  mobileNoteDescription: {
    fontSize: 14,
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

  // Investment specific styles
  investmentHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  investmentHighlightTitle: {
    color: '#856404',
  },

  investmentHighlightText: {
    color: '#856404',
  },

  // Details specific styles
  detailsHighlight: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  detailsHighlightTitle: {
    color: '#155724',
  },

  detailsHighlightText: {
    color: '#155724',
  },

  // Popup specific styles
  popupHighlight: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  popupHighlightTitle: {
    color: '#0c5460',
  },

  popupHighlightText: {
    color: '#0c5460',
  },

  // Dialog specific styles
  dialogHighlight: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  dialogHighlightTitle: {
    color: '#004085',
  },

  dialogHighlightText: {
    color: '#004085',
  },

  // Body specific styles
  bodyHighlight: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },

  bodyHighlightTitle: {
    color: '#721c24',
  },

  bodyHighlightText: {
    color: '#721c24',
  },

  // Header specific styles
  headerHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  headerHighlightTitle: {
    color: '#856404',
  },

  // Footer specific styles
  footerHighlight: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  footerHighlightButton: {
    backgroundColor: '#28a745',
  },

  footerHighlightButtonText: {
    color: '#ffffff',
  },

  // List specific styles
  listHighlight: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  listHighlightItem: {
    borderBottomColor: '#17a2b8',
  },

  listHighlightItemText: {
    color: '#0c5460',
  },

  // Note specific styles
  noteHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  noteHighlightText: {
    color: '#856404',
  },

  noteHighlightDescription: {
    color: '#856404',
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
