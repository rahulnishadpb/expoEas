import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Price area container
  priceArea: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },

  // Cut price text
  cutPrice: {
    fontSize: 16,
    color: '#6c757d',
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },

  // Green container
  greenContainer: {
    backgroundColor: '#28a745',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Green text
  greenText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: 'bold',
  },

  // Size variants
  small: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginVertical: 6,
  },

  smallCutPrice: {
    fontSize: 14,
  },

  smallGreenText: {
    fontSize: 10,
  },

  medium: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginVertical: 8,
  },

  mediumCutPrice: {
    fontSize: 16,
  },

  mediumGreenText: {
    fontSize: 12,
  },

  large: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginVertical: 12,
  },

  largeCutPrice: {
    fontSize: 18,
  },

  largeGreenText: {
    fontSize: 14,
  },

  // Color variants
  primary: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  primaryCutPrice: {
    color: '#007bff',
  },

  primaryGreenContainer: {
    backgroundColor: '#007bff',
  },

  secondary: {
    backgroundColor: '#f8f9fa',
    borderColor: '#6c757d',
  },

  secondaryCutPrice: {
    color: '#6c757d',
  },

  secondaryGreenContainer: {
    backgroundColor: '#6c757d',
  },

  success: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  successCutPrice: {
    color: '#28a745',
  },

  successGreenContainer: {
    backgroundColor: '#28a745',
  },

  danger: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },

  dangerCutPrice: {
    color: '#dc3545',
  },

  dangerGreenContainer: {
    backgroundColor: '#dc3545',
  },

  warning: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  warningCutPrice: {
    color: '#ffc107',
  },

  warningGreenContainer: {
    backgroundColor: '#ffc107',
  },

  info: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  infoCutPrice: {
    color: '#17a2b8',
  },

  infoGreenContainer: {
    backgroundColor: '#17a2b8',
  },

  // State variants
  active: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  inactive: {
    backgroundColor: '#f8f9fa',
    borderColor: '#e9ecef',
  },

  disabled: {
    opacity: 0.5,
    backgroundColor: '#f8f9fa',
  },

  selected: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  // Layout variants
  horizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  vertical: {
    flexDirection: 'column',
    alignItems: 'center',
  },

  // Spacing variants
  spacingSmall: {
    marginVertical: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },

  spacingMedium: {
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  spacingLarge: {
    marginVertical: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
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
    borderRadius: 6,
  },

  borderRoundedLarge: {
    borderRadius: 8,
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
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  uncheckedState: {
    backgroundColor: '#f8f9fa',
    borderColor: '#e9ecef',
  },

  // Loading state
  loading: {
    opacity: 0.6,
  },

  // Error state
  error: {
    borderColor: '#dc3545',
    backgroundColor: '#f8d7da',
  },

  // Success state
  success: {
    borderColor: '#28a745',
    backgroundColor: '#d4edda',
  },

  // Warning state
  warning: {
    borderColor: '#ffc107',
    backgroundColor: '#fff3cd',
  },

  // Info state
  info: {
    borderColor: '#17a2b8',
    backgroundColor: '#d1ecf1',
  },

  // Responsive design
  responsive: {
    ...(isTablet ? {
      paddingHorizontal: 16,
      paddingVertical: 12,
      marginVertical: 12,
      cutPrice: {
        fontSize: 18,
      },
      greenText: {
        fontSize: 14,
      },
    } : {
      paddingHorizontal: 12,
      paddingVertical: 8,
      marginVertical: 8,
      cutPrice: {
        fontSize: 16,
      },
      greenText: {
        fontSize: 12,
      },
    }),
  },

  // Tablet styles
  tablet: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginVertical: 12,
  },

  tabletCutPrice: {
    fontSize: 18,
  },

  tabletGreenText: {
    fontSize: 14,
  },

  // Mobile styles
  mobile: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginVertical: 8,
  },

  mobileCutPrice: {
    fontSize: 16,
  },

  mobileGreenText: {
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
    backgroundColor: '#f8f9fa',
  },

  // Selected styles
  selected: {
    borderColor: '#007bff',
    backgroundColor: '#e3f2fd',
  },

  // Active styles
  active: {
    borderColor: '#007bff',
    backgroundColor: '#e3f2fd',
  },

  // Inactive styles
  inactive: {
    borderColor: '#e9ecef',
    backgroundColor: '#ffffff',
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

  // Premium specific styles
  premiumHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  premiumHighlightCutPrice: {
    color: '#856404',
    textDecorationLine: 'line-through',
  },

  premiumHighlightGreenContainer: {
    backgroundColor: '#ffc107',
  },

  premiumHighlightGreenText: {
    color: '#856404',
  },

  // Discount specific styles
  discountHighlight: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  discountHighlightCutPrice: {
    color: '#155724',
    textDecorationLine: 'line-through',
  },

  discountHighlightGreenContainer: {
    backgroundColor: '#28a745',
  },

  discountHighlightGreenText: {
    color: '#ffffff',
  },

  // Savings specific styles
  savingsHighlight: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  savingsHighlightCutPrice: {
    color: '#004085',
    textDecorationLine: 'line-through',
  },

  savingsHighlightGreenContainer: {
    backgroundColor: '#007bff',
  },

  savingsHighlightGreenText: {
    color: '#ffffff',
  },

  // Price specific styles
  priceHighlight: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },

  priceHighlightCutPrice: {
    color: '#721c24',
    textDecorationLine: 'line-through',
  },

  priceHighlightGreenContainer: {
    backgroundColor: '#dc3545',
  },

  priceHighlightGreenText: {
    color: '#ffffff',
  },

  // Percentage specific styles
  percentageHighlight: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  percentageHighlightCutPrice: {
    color: '#0c5460',
    textDecorationLine: 'line-through',
  },

  percentageHighlightGreenContainer: {
    backgroundColor: '#17a2b8',
  },

  percentageHighlightGreenText: {
    color: '#ffffff',
  },

  // Cut price specific styles
  cutPriceHighlight: {
    textDecorationLine: 'line-through',
    textDecorationColor: '#dc3545',
    textDecorationStyle: 'solid',
  },

  cutPriceNormal: {
    textDecorationLine: 'line-through',
    textDecorationColor: '#6c757d',
    textDecorationStyle: 'solid',
  },

  // Green container specific styles
  greenContainerHighlight: {
    backgroundColor: '#28a745',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  greenContainerNormal: {
    backgroundColor: '#28a745',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  // Green text specific styles
  greenTextHighlight: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },

  greenTextNormal: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },

  // Container specific styles
  containerHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
    borderWidth: 2,
  },

  containerNormal: {
    backgroundColor: '#f8f9fa',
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
