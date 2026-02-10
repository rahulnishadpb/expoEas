import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  // Main container
  container: {
    marginVertical: 8,
  },

  // Toggle container
  toggleContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e9ecef',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  // Check wrapper
  checkWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  // Switch component
  switch: {
    marginRight: 12,
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
  },

  // Check content
  checkContent: {
    flex: 1,
  },

  // Check title
  checkTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  // Bold text
  boldText: {
    fontWeight: 'bold',
    color: '#007bff',
  },

  // Check subtitle
  checkSubtitle: {
    fontSize: 14,
    color: '#6c757d',
    fontStyle: 'italic',
    marginTop: 4,
    lineHeight: 20,
  },

  // Size variants
  small: {
    padding: 12,
  },

  smallTitle: {
    fontSize: 14,
  },

  smallSubtitle: {
    fontSize: 12,
  },

  medium: {
    padding: 16,
  },

  mediumTitle: {
    fontSize: 16,
  },

  mediumSubtitle: {
    fontSize: 14,
  },

  large: {
    padding: 20,
  },

  largeTitle: {
    fontSize: 18,
  },

  largeSubtitle: {
    fontSize: 16,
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

  // Color variants
  primary: {
    borderColor: '#007bff',
  },

  secondary: {
    borderColor: '#6c757d',
  },

  success: {
    borderColor: '#28a745',
  },

  danger: {
    borderColor: '#dc3545',
  },

  warning: {
    borderColor: '#ffc107',
  },

  info: {
    borderColor: '#17a2b8',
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

  // Animation styles
  pressable: {
    transform: [{ scale: 1 }],
  },

  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.8,
  },

  // Switch variants
  switchSmall: {
    transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }],
  },

  switchMedium: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
  },

  switchLarge: {
    transform: [{ scaleX: 1 }, { scaleY: 1 }],
  },

  // Switch colors
  switchPrimary: {
    trackColor: { false: '#e0e0e0', true: '#007bff' },
    thumbColor: '#ffffff',
  },

  switchSecondary: {
    trackColor: { false: '#e0e0e0', true: '#6c757d' },
    thumbColor: '#ffffff',
  },

  switchSuccess: {
    trackColor: { false: '#e0e0e0', true: '#28a745' },
    thumbColor: '#ffffff',
  },

  switchDanger: {
    trackColor: { false: '#e0e0e0', true: '#dc3545' },
    thumbColor: '#ffffff',
  },

  switchWarning: {
    trackColor: { false: '#e0e0e0', true: '#ffc107' },
    thumbColor: '#ffffff',
  },

  switchInfo: {
    trackColor: { false: '#e0e0e0', true: '#17a2b8' },
    thumbColor: '#ffffff',
  },

  // Responsive styles
  tablet: {
    padding: 20,
  },

  tabletTitle: {
    fontSize: 18,
  },

  tabletSubtitle: {
    fontSize: 16,
  },

  mobile: {
    padding: 16,
  },

  mobileTitle: {
    fontSize: 16,
  },

  mobileSubtitle: {
    fontSize: 14,
  },

  // Layout variants
  horizontal: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  vertical: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

  // Spacing variants
  spacingSmall: {
    marginVertical: 4,
    padding: 12,
  },

  spacingMedium: {
    marginVertical: 8,
    padding: 16,
  },

  spacingLarge: {
    marginVertical: 12,
    padding: 20,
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
    backgroundColor: '#ffffff',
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

  // Custom Badge Styles
  badgeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  badgeShape: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  svgIcon: {
    position: 'absolute',
    zIndex: 1,
  },

  badgeText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    position: 'absolute',
    zIndex: 2,
    top: '50%',
    left: '50%',
    transform: [{ translateX: -10 }, { translateY: -8 }],
  },

  // Checkbox container
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  checkboxText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  // Content wrapper
  contentWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  // Badge wrapper
  badgeWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default styles;
