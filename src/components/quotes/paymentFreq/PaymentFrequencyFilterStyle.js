import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Frequency center container
  frequencyCenter: {
    alignItems: 'center',
    marginVertical: 12,
  },

  // Frequency filter outer container
  frequencyFilterOuter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  // Frequency option
  frequencyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e9ecef',
    marginHorizontal: 4,
    marginVertical: 2,
    minWidth: 80,
    justifyContent: 'center',
  },

  // Selected frequency option
  frequencyOptionSelected: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  // Radio button
  radioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#6c757d',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Selected radio button
  radioButtonSelected: {
    borderColor: '#007bff',
  },

  // Radio button inner dot
  radioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007bff',
  },

  // Frequency text
  frequencyText: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },

  // Selected frequency text
  frequencyTextSelected: {
    color: '#007bff',
    fontWeight: '600',
  },

  // Size variants
  small: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    minWidth: 60,
  },

  smallRadioButton: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 6,
  },

  smallRadioButtonInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  smallFrequencyText: {
    fontSize: 12,
  },

  medium: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: 80,
  },

  mediumRadioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },

  mediumRadioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  mediumFrequencyText: {
    fontSize: 14,
  },

  large: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    minWidth: 100,
  },

  largeRadioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 10,
  },

  largeRadioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  largeFrequencyText: {
    fontSize: 16,
  },

  // Color variants
  primary: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  primaryRadioButton: {
    borderColor: '#007bff',
  },

  primaryRadioButtonInner: {
    backgroundColor: '#007bff',
  },

  primaryFrequencyText: {
    color: '#007bff',
  },

  secondary: {
    backgroundColor: '#f8f9fa',
    borderColor: '#6c757d',
  },

  secondaryRadioButton: {
    borderColor: '#6c757d',
  },

  secondaryRadioButtonInner: {
    backgroundColor: '#6c757d',
  },

  secondaryFrequencyText: {
    color: '#6c757d',
  },

  success: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  successRadioButton: {
    borderColor: '#28a745',
  },

  successRadioButtonInner: {
    backgroundColor: '#28a745',
  },

  successFrequencyText: {
    color: '#28a745',
  },

  danger: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },

  dangerRadioButton: {
    borderColor: '#dc3545',
  },

  dangerRadioButtonInner: {
    backgroundColor: '#dc3545',
  },

  dangerFrequencyText: {
    color: '#dc3545',
  },

  warning: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  warningRadioButton: {
    borderColor: '#ffc107',
  },

  warningRadioButtonInner: {
    backgroundColor: '#ffc107',
  },

  warningFrequencyText: {
    color: '#ffc107',
  },

  info: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },

  infoRadioButton: {
    borderColor: '#17a2b8',
  },

  infoRadioButtonInner: {
    backgroundColor: '#17a2b8',
  },

  infoFrequencyText: {
    color: '#17a2b8',
  },

  // State variants
  active: {
    backgroundColor: '#e3f2fd',
    borderColor: '#007bff',
  },

  inactive: {
    backgroundColor: '#ffffff',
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
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  vertical: {
    flexDirection: 'column',
    alignItems: 'center',
  },

  // Spacing variants
  spacingSmall: {
    gap: 4,
    marginVertical: 8,
  },

  spacingMedium: {
    gap: 8,
    marginVertical: 12,
  },

  spacingLarge: {
    gap: 12,
    marginVertical: 16,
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

  // Responsive design
  responsive: {
    ...(isTablet ? {
      gap: 12,
      marginVertical: 16,
      frequencyOption: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        minWidth: 100,
      },
      frequencyText: {
        fontSize: 16,
      },
    } : {
      gap: 8,
      marginVertical: 12,
      frequencyOption: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        minWidth: 80,
      },
      frequencyText: {
        fontSize: 14,
      },
    }),
  },

  // Tablet styles
  tablet: {
    gap: 12,
    marginVertical: 16,
  },

  tabletFrequencyOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    minWidth: 100,
  },

  tabletFrequencyText: {
    fontSize: 16,
  },

  tabletRadioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 10,
  },

  tabletRadioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  // Mobile styles
  mobile: {
    gap: 8,
    marginVertical: 12,
  },

  mobileFrequencyOption: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: 80,
  },

  mobileFrequencyText: {
    fontSize: 14,
  },

  mobileRadioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },

  mobileRadioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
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

  // Frequency specific styles
  frequencyHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  frequencyHighlightText: {
    color: '#856404',
    fontWeight: 'bold',
  },

  // Radio button specific styles
  radioButtonHighlight: {
    borderColor: '#ffc107',
  },

  radioButtonHighlightInner: {
    backgroundColor: '#ffc107',
  },

  // Frequency text specific styles
  frequencyTextHighlight: {
    color: '#856404',
    fontWeight: 'bold',
  },

  // Container specific styles
  containerHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  // Option specific styles
  optionHighlight: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },

  // Selected option specific styles
  selectedOptionHighlight: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },

  // Unselected option specific styles
  unselectedOptionHighlight: {
    backgroundColor: '#ffffff',
    borderColor: '#e9ecef',
  },
});

export default styles;
