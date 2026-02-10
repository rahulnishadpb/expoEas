import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Main container
  container: {
    marginBottom: 16,
  },

  // Header section
  header: {
    marginBottom: 16,
    alignItems: 'center',
  },

  // Title
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 28,
  },

  // Subtitle
  subtitle: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 8,
  },

  // Badge container
  badge: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
    padding: 12,
  },

  // Badge content
  badgeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Badge left (clickable name)
  badgeLeft: {
    flex: 1,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },

  // Badge left text
  badgeLeftText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007bff',
  },

  // Badge right (age)
  badgeRight: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6c757d',
    backgroundColor: '#e9ecef',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },

  // Size variants
  small: {
    padding: 8,
  },

  smallTitle: {
    fontSize: 16,
  },

  smallSubtitle: {
    fontSize: 12,
  },

  smallBadgeLeftText: {
    fontSize: 14,
  },

  smallBadgeRight: {
    fontSize: 14,
  },

  medium: {
    padding: 12,
  },

  mediumTitle: {
    fontSize: 18,
  },

  mediumSubtitle: {
    fontSize: 14,
  },

  mediumBadgeLeftText: {
    fontSize: 16,
  },

  mediumBadgeRight: {
    fontSize: 16,
  },

  large: {
    padding: 16,
  },

  largeTitle: {
    fontSize: 22,
  },

  largeSubtitle: {
    fontSize: 16,
  },

  largeBadgeLeftText: {
    fontSize: 18,
  },

  largeBadgeRight: {
    fontSize: 18,
  },

  // Color variants
  primary: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  primaryTitle: {
    color: '#007bff',
  },

  primaryBadgeLeftText: {
    color: '#007bff',
  },

  secondary: {
    backgroundColor: '#f8f9fa',
    borderColor: '#6c757d',
  },

  secondaryTitle: {
    color: '#6c757d',
  },

  secondaryBadgeLeftText: {
    color: '#6c757d',
  },

  success: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  successTitle: {
    color: '#28a745',
  },

  successBadgeLeftText: {
    color: '#28a745',
  },

  danger: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },

  dangerTitle: {
    color: '#dc3545',
  },

  dangerBadgeLeftText: {
    color: '#dc3545',
  },

  warning: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  warningTitle: {
    color: '#ffc107',
  },

  warningBadgeLeftText: {
    color: '#ffc107',
  },

  info: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  infoTitle: {
    color: '#17a2b8',
  },

  infoBadgeLeftText: {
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
  },

  vertical: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

  // Spacing variants
  spacingSmall: {
    marginBottom: 8,
    padding: 8,
  },

  spacingMedium: {
    marginBottom: 16,
    padding: 12,
  },

  spacingLarge: {
    marginBottom: 24,
    padding: 16,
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
      padding: 16,
      title: {
        fontSize: 22,
      },
      subtitle: {
        fontSize: 16,
      },
    } : {
      padding: 12,
      title: {
        fontSize: 18,
      },
      subtitle: {
        fontSize: 14,
      },
    }),
  },

  // Tablet styles
  tablet: {
    padding: 16,
  },

  tabletTitle: {
    fontSize: 22,
  },

  tabletSubtitle: {
    fontSize: 16,
  },

  tabletBadgeLeftText: {
    fontSize: 18,
  },

  tabletBadgeRight: {
    fontSize: 18,
  },

  // Mobile styles
  mobile: {
    padding: 12,
  },

  mobileTitle: {
    fontSize: 18,
  },

  mobileSubtitle: {
    fontSize: 14,
  },

  mobileBadgeLeftText: {
    fontSize: 16,
  },

  mobileBadgeRight: {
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

  // Badge specific styles
  badgeHover: {
    backgroundColor: '#e3f2fd',
  },

  badgePress: {
    backgroundColor: '#d1ecf1',
  },

  badgeActive: {
    backgroundColor: '#007bff',
  },

  badgeInactive: {
    backgroundColor: 'transparent',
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
});

export default styles;
