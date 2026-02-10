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

  // Modal container
  modalContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    width: '100%',
    maxWidth: 500,
    maxHeight: '85%',
    minHeight: 300,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    flex: 1,
  },

  // Modal header
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },

  // Close button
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

  // Modal content
  modalContent: {
    flex: 1,
    padding: 16,
    paddingBottom: 0,
  },

  // Scroll content container
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: 16,
  },

  // Cards container
  cardsContainer: {
    marginTop: 16,
  },

  // Card inner
  cardInner: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e9ecef',
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  // Selected card
  cardInnerSelected: {
    borderColor: '#007bff',
    backgroundColor: '#e3f2fd',
  },

  // Card year section
  cardYear: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  // Circle indicator
  circle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#6c757d',
    marginRight: 8,
  },

  // Selected circle
  circleSelected: {
    backgroundColor: '#007bff',
  },

  // Year text
  yearText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

  // Offer section
  offerSection: {
    alignItems: 'flex-end',
  },

  // Offer text
  offerText: {
    fontSize: 12,
    color: '#6c757d',
    marginBottom: 4,
  },

  // Offer shape
  offerShape: {
    backgroundColor: '#28a745',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 60,
    alignItems: 'center',
  },

  // Selected offer shape
  offerShapeSelected: {
    backgroundColor: '#007bff',
  },

  // Offer value
  offerValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  // Modal footer
  modalFooter: {
    padding: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    backgroundColor: '#ffffff',
  },

  // Submit button
  submitButton: {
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

  // Disabled submit button
  submitButtonDisabled: {
    backgroundColor: '#e9ecef',
    elevation: 0,
    shadowOpacity: 0,
  },

  // Submit button text
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Disabled submit button text
  submitButtonTextDisabled: {
    color: '#6c757d',
  },

  // Size variants
  small: {
    maxWidth: 300,
  },

  medium: {
    maxWidth: 400,
  },

  large: {
    maxWidth: 500,
  },

  // Tablet styles
  tablet: {
    maxWidth: 600,
  },

  tabletCardInner: {
    padding: 20,
  },

  tabletYearText: {
    fontSize: 18,
  },

  tabletOfferValue: {
    fontSize: 18,
  },

  // Mobile styles
  mobile: {
    maxWidth: width - 40,
  },

  mobileCardInner: {
    padding: 12,
  },

  mobileYearText: {
    fontSize: 14,
  },

  mobileOfferValue: {
    fontSize: 14,
  },

  // Animation styles
  cardPressable: {
    transform: [{ scale: 1 }],
  },

  cardPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.8,
  },

  // Color variants
  primary: {
    borderColor: '#007bff',
    backgroundColor: '#e3f2fd',
  },

  secondary: {
    borderColor: '#6c757d',
    backgroundColor: '#f8f9fa',
  },

  success: {
    borderColor: '#28a745',
    backgroundColor: '#d4edda',
  },

  danger: {
    borderColor: '#dc3545',
    backgroundColor: '#f8d7da',
  },

  warning: {
    borderColor: '#ffc107',
    backgroundColor: '#fff3cd',
  },

  info: {
    borderColor: '#17a2b8',
    backgroundColor: '#d1ecf1',
  },

  // State variants
  active: {
    borderColor: '#007bff',
    backgroundColor: '#e3f2fd',
  },

  inactive: {
    borderColor: '#e9ecef',
    backgroundColor: '#ffffff',
  },

  disabled: {
    opacity: 0.5,
    backgroundColor: '#f8f9fa',
  },

  selected: {
    borderColor: '#007bff',
    backgroundColor: '#e3f2fd',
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
    padding: 12,
  },

  spacingMedium: {
    padding: 16,
  },

  spacingLarge: {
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
    backgroundColor: '#e3f2fd',
  },

  uncheckedState: {
    borderColor: '#e9ecef',
    backgroundColor: '#ffffff',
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
      maxWidth: 600,
      padding: 20,
    } : {
      maxWidth: width - 40,
      padding: 16,
    }),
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
});

export default styles;
