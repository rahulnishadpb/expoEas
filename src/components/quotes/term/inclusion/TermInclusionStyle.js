import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main container
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
    marginVertical: 4,
  },

  // Addons container
  addonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // flexWrap: 'wrap',
  },

  // Inclusion block (base style)
  inclusionBlock: {
    paddingHorizontal: 7,
    width: 120,
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 8,
    marginBottom: 4,
    // flexDirection: 'row',
    // alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 36,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  inclusionTextWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  // Inclusion text
  inclusionText: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'left',
  },

  // Dark text (for "Rider(s)" part)
  darkText: {
    color: '#666',
    fontSize: 10,
    fontWeight: '400',
  },

  // Container for rider text and dropdown icon
  riderTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Dropdown icon
  dropdownIcon: {
    marginLeft: 2,
  },

  // No addons text
  noAddons: {
    fontSize: 10,
    color: '#999',
    fontStyle: 'italic',
    textAlign: 'center',
  },

  // Card name variants
  'term--inclusion': {
    backgroundColor: 'transparent',
  },

  // Button color variants
  'text--btn-green': {
    backgroundColor: '#fff',
    borderWidth: 1,
    // width: 130,
    borderColor: '#c3e6cb',
  },
  'text--btn-green-text': {
    color: '#155724',
  },

  'text--btn-red': {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f5c6cb',
  },
  'text--btn-red-text': {
    color: '#721c24',
  },

  // Alternative color schemes
  green: {
    backgroundColor: '#28a745',
    borderWidth: 1,
    borderColor: '#28a745',
  },
  greenText: {
    color: '#ffffff',
  },

  red: {
    backgroundColor: '#dc3545',
    borderWidth: 1,
    borderColor: '#dc3545',
  },
  redText: {
    color: '#ffffff',
  },

  blue: {
    backgroundColor: '#007bff',
    borderWidth: 1,
    borderColor: '#007bff',
  },
  blueText: {
    color: '#ffffff',
  },

  orange: {
    backgroundColor: '#fd7e14',
    borderWidth: 1,
    borderColor: '#fd7e14',
  },
  orangeText: {
    color: '#ffffff',
  },

  purple: {
    backgroundColor: '#6f42c1',
    borderWidth: 1,
    borderColor: '#6f42c1',
  },
  purpleText: {
    color: '#ffffff',
  },

  // Outline variants
  outlineGreen: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#28a745',
  },
  outlineGreenText: {
    color: '#28a745',
  },

  outlineRed: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#dc3545',
  },
  outlineRedText: {
    color: '#dc3545',
  },

  outlineBlue: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007bff',
  },
  outlineBlueText: {
    color: '#007bff',
  },

  // Size variants
  small: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    minHeight: 32,
  },
  smallText: {
    fontSize: 10,
  },

  large: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
  },
  largeText: {
    fontSize: 16,
  },

  // Layout variants
  vertical: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  verticalBlock: {
    marginRight: 0,
    marginBottom: 8,
    width: '100%',
  },

  horizontal: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Spacing variants
  marginSmall: {
    marginVertical: 2,
  },
  marginMedium: {
    marginVertical: 4,
  },
  marginLarge: {
    marginVertical: 8,
  },

  paddingSmall: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  paddingMedium: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  paddingLarge: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  // Disabled state
  disabled: {
    opacity: 0.6,
    backgroundColor: '#e9ecef',
    borderColor: '#e9ecef',
  },
  disabledText: {
    color: '#6c757d',
  },

  // Loading state
  loading: {
    opacity: 0.7,
  },

  // Full width
  fullWidth: {
    width: '100%',
  },

  // Rounded variants
  rounded: {
    borderRadius: 20,
  },
  roundedSmall: {
    borderRadius: 4,
  },
  roundedLarge: {
    borderRadius: 12,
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
});

export default styles;
