import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Main container
  compareAddSection: {
    flexDirection: 'row',
  },

  // Plan Action Bar style for term--add-compare-block
  'term--add-compare-block': {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    justifyContent: 'flex-start',
    paddingVertical: 0,
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
    borderRadius: 0,
    marginVertical: 0,
    borderWidth: 0,
    borderColor: 'transparent',
    elevation: 0,
    shadowOpacity: 0,
  },

  // Checkbox outer container
  boxCheckboxOuter: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  // Plan Action Bar checkbox outer
  'term--add-compare-blockCheckboxOuter': {
    width: 14,
    height: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },

  // Checkbox container
  boxCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#6c757d',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Plan Action Bar checkbox style (circular)
  'term--add-compare-blockCheckbox': {
    width: 14,
    height: 14,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#0065ff',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Checked state
  checkboxChecked: {
    width: 12,
    height: 12,
    borderRadius: 2,
    backgroundColor: '#007bff',
  },

  // Plan Action Bar checked state (circular inner)
  'term--add-compare-blockChecked': {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#ffffff',
  },

  // Label container
  labelContainer: {
    // flex: 1,
    justifyContent: 'center',
  },

  // Label text
  labelText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },

  // Plan Action Bar label text style
  'term--add-compare-blockText': {
    fontSize: 12,
    color: '#0065ff',
    fontWeight: '500',
    marginLeft: 0,
    flexShrink: 0,
    flexWrap: 'nowrap',
  },

  // Travel Compare Block style
  'travel--add-compare-block': {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingVertical: 0,
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
    borderRadius: 0,
    marginVertical: 0,
    borderWidth: 0,
    borderColor: 'transparent',
    elevation: 0,
    shadowOpacity: 0,
  },

  // Travel Compare Block container (replaces compareAddSection for travel)
  'travel--add-compare-blockContainer': {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
  },

  // Travel checkbox outer
  'travel--add-compare-blockCheckboxOuter': {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 0,
  },

  // Travel checkbox style
  'travel--add-compare-blockCheckbox': {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#2a63f6',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Travel checked state
  'travel--add-compare-blockChecked': {
    width: 14,
    height: 14,
    borderRadius: 2,
    backgroundColor: '#2a63f6',
  },

  // Travel label text style
  'travel--add-compare-blockText': {
    fontSize: 12,
    color: '#2a63f6',
    fontWeight: '500',
    marginLeft: 0,
    flexShrink: 0,
    flexWrap: 'nowrap',
  },

  // Size variants
  small: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },

  smallCheckbox: {
    width: 18,
    height: 18,
  },

  smallCheckboxChecked: {
    width: 10,
    height: 10,
  },

  medium: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },

  mediumCheckbox: {
    width: 20,
    height: 20,
  },

  mediumCheckboxChecked: {
    width: 12,
    height: 12,
  },

  large: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  largeCheckbox: {
    width: 24,
    height: 24,
  },

  largeCheckboxChecked: {
    width: 14,
    height: 14,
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

  // Checkbox color variants
  checkboxPrimary: {
    borderColor: '#007bff',
  },

  checkboxSecondary: {
    borderColor: '#6c757d',
  },

  checkboxSuccess: {
    borderColor: '#28a745',
  },

  checkboxDanger: {
    borderColor: '#dc3545',
  },

  checkboxWarning: {
    borderColor: '#ffc107',
  },

  checkboxInfo: {
    borderColor: '#17a2b8',
  },

  // Checked color variants
  checkedPrimary: {
    backgroundColor: '#007bff',
  },

  checkedSecondary: {
    backgroundColor: '#6c757d',
  },

  checkedSuccess: {
    backgroundColor: '#28a745',
  },

  checkedDanger: {
    backgroundColor: '#dc3545',
  },

  checkedWarning: {
    backgroundColor: '#ffc107',
  },

  checkedInfo: {
    backgroundColor: '#17a2b8',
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

  // Animation styles
  pressable: {
    transform: [{ scale: 1 }],
  },

  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.8,
  },

  // Responsive styles
  tablet: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },

  mobile: {
    paddingVertical: 8,
    paddingHorizontal: 12,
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
    marginVertical: 2,
    paddingVertical: 6,
  },

  spacingMedium: {
    marginVertical: 4,
    paddingVertical: 8,
  },

  spacingLarge: {
    marginVertical: 8,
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

  textBold: {
    fontWeight: 'bold',
  },

  textNormal: {
    fontWeight: 'normal',
  },

  textLightWeight: {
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

  // Custom class support
  'addClass': {
    // This will be used for dynamic class names
  },
});

export default styles;
