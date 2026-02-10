import { StyleSheet, Dimensions } from 'react-native';
import getColors from '../../../utilities/Color';
const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const Colors = getColors();

const styles = StyleSheet.create({
  // Main container
  container: {
    marginVertical: 8,
  },

  // Effective saving button
  effectiveSaving: {
    // backgroundColor: '#d4edda',
    // borderRadius: 8,
    // paddingVertical: 12,
    // paddingHorizontal: 16,
    // borderWidth: 1,
    // borderColor: '#28a745',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Effective content
  effectiveContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Effective text
  effectiveText: {
    fontSize: 9,
    color: '#155724',
    fontWeight: '500',
  },

  // Effective percentage
  effectivePercentage: {
    textDecorationLine: 'underline',
    fontSize: 9,
    fontWeight: 'bold',
    color: Colors.BLUE1,
  },

  // Size variants
  small: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },

  smallText: {
    fontSize: 14,
  },

  smallPercentage: {
    fontSize: 16,
  },

  medium: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  mediumText: {
    fontSize: 16,
  },

  mediumPercentage: {
    fontSize: 18,
  },

  large: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },

  largeText: {
    fontSize: 18,
  },

  largePercentage: {
    fontSize: 20,
  },

  // Color variants
  primary: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  primaryText: {
    color: '#004085',
  },

  primaryPercentage: {
    color: '#007bff',
  },

  secondary: {
    backgroundColor: '#f8f9fa',
    borderColor: '#6c757d',
  },

  secondaryText: {
    color: '#495057',
  },

  secondaryPercentage: {
    color: '#6c757d',
  },

  success: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  successText: {
    color: '#155724',
  },

  successPercentage: {
    color: '#28a745',
  },

  danger: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },

  dangerText: {
    color: '#721c24',
  },

  dangerPercentage: {
    color: '#dc3545',
  },

  warning: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  warningText: {
    color: '#856404',
  },

  warningPercentage: {
    color: '#ffc107',
  },

  info: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  infoText: {
    color: '#0c5460',
  },

  infoPercentage: {
    color: '#17a2b8',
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
    justifyContent: 'center',
  },

  vertical: {
    flexDirection: 'column',
    alignItems: 'center',
  },

  // Spacing variants
  spacingSmall: {
    marginVertical: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },

  spacingMedium: {
    marginVertical: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  spacingLarge: {
    marginVertical: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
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
      paddingVertical: 16,
      paddingHorizontal: 20,
      text: {
        fontSize: 18,
      },
      percentage: {
        fontSize: 20,
      },
    } : {
      paddingVertical: 12,
      paddingHorizontal: 16,
      text: {
        fontSize: 16,
      },
      percentage: {
        fontSize: 18,
      },
    }),
  },

  // Tablet styles
  tablet: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },

  tabletText: {
    fontSize: 18,
  },

  tabletPercentage: {
    fontSize: 20,
  },

  // Mobile styles
  mobile: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  mobileText: {
    fontSize: 16,
  },

  mobilePercentage: {
    fontSize: 18,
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
    backgroundColor: '#c3e6cb',
  },

  // Press styles
  press: {
    backgroundColor: '#b8dacc',
    transform: [{ scale: 0.98 }],
  },

  // Disabled styles
  disabled: {
    opacity: 0.5,
    backgroundColor: '#f8f9fa',
  },

  // Selected styles
  selected: {
    borderColor: '#28a745',
    backgroundColor: '#d4edda',
  },

  // Active styles
  active: {
    borderColor: '#28a745',
    backgroundColor: '#d4edda',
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

  // Effective saving specific styles
  effectiveSavingHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  effectiveSavingHighlightText: {
    color: '#856404',
  },

  effectiveSavingHighlightPercentage: {
    color: '#ffc107',
  },

  // Savings specific styles
  savingsHighlight: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  savingsHighlightText: {
    color: '#0c5460',
  },

  savingsHighlightPercentage: {
    color: '#17a2b8',
  },

  // Percentage specific styles
  percentageHighlight: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  percentageHighlightText: {
    color: '#155724',
  },

  percentageHighlightPercentage: {
    color: '#28a745',
  },

  // Container specific styles
  containerHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
    borderWidth: 2,
  },

  containerNormal: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
    borderWidth: 1,
  },

  // Content specific styles
  contentHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  contentNormal: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  // Text specific styles
  textHighlight: {
    color: '#856404',
    fontWeight: 'bold',
  },

  textNormal: {
    color: '#155724',
    fontWeight: '500',
  },

  // Percentage specific styles
  percentageHighlight: {
    color: '#ffc107',
    fontWeight: 'bold',
    fontSize: 20,
  },

  percentageNormal: {
    color: '#28a745',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default styles;
