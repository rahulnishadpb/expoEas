import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main container
  addonLeft: {
    flex: 1,
    // paddingHorizontal: 16,
    // paddingVertical: 8,
  },

  // Addon main container
  addonMains: {
    marginBottom: 16,
  },

  // Addon left header
  addonLeftHeader: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 12,
  },

  // Inline addons container
  inlineAddons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },

  // Inline addons title
  inlineAddonsTitle: {
    marginRight: 16,
    marginBottom: 4,
  },

  // Addon title text
  addOnTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },

  // No addons text
  noAddons: {
    fontSize: 14,
    color: '#6c757d',
    fontStyle: 'italic',
  },

  // Claim group container
  claimGroup: {
    marginTop: 8,
  },

  // Inclusion card base
  inclusionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  // Half width card (when both cards exist)
  inclusionCardHalf: {
    flex: 1,
    marginHorizontal: 4,
  },

  // Full width card
  inclusionCardFull: {
    width: '100%',
  },

  // Inclusion header
  inclusionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },

  // Inclusion header title
  inclusionHeaderTitle: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },

  // Bold text
  boldText: {
    fontWeight: 'bold',
  },

  // Color variants for different types
  colorIncluded: {
    color: '#28a745',
  },

  colorOptional: {
    color: '#dc3545',
  },

  colorFree: {
    color: '#17a2b8',
  },

  colorPremium: {
    color: '#6f42c1',
  },

  // Arrow custom button
  arrowCustom: {
    width: 20,
    height: 20,
    borderRadius: 100,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },

  // Arrow icon
  arrowIcon: {
    width: 5,
    height: 5,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#6c757d',
    transform: [{ rotate: '45deg' }],
  },

  // Card variants
  cardIncluded: {
    borderLeftWidth: 4,
    borderLeftColor: '#28a745',
  },

  cardOptional: {
    borderLeftWidth: 4,
    borderLeftColor: '#dc3545',
  },

  cardFree: {
    borderLeftWidth: 4,
    borderLeftColor: '#17a2b8',
  },

  cardPremium: {
    borderLeftWidth: 4,
    borderLeftColor: '#6f42c1',
  },

  // Size variants
  small: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  smallText: {
    fontSize: 12,
  },

  medium: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  mediumText: {
    fontSize: 14,
  },

  large: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  largeText: {
    fontSize: 16,
  },

  // Layout variants
  horizontal: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  vertical: {
    flexDirection: 'column',
  },

  // Spacing variants
  compact: {
    marginBottom: 8,
  },

  spaced: {
    marginBottom: 16,
  },

  // State variants
  active: {
    backgroundColor: '#e3f2fd',
    borderColor: '#2196f3',
  },

  inactive: {
    backgroundColor: '#f8f9fa',
    borderColor: '#dee2e6',
    opacity: 0.6,
  },

  // Animation styles (for future use)
  pressable: {
    transform: [{ scale: 1 }],
  },

  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.8,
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

  // Responsive variants
  tablet: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  mobile: {
    flexDirection: 'column',
  },

  // Addon list container
  addonListContainer: {
    flex: 1,
  },

  // Addon left ul (list container)
  addonLeftUl: {
    flexDirection: 'column',
    paddingVertical: 8,
  },

  // Addon list styles
  addonList: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  addonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    marginBottom: 8,
  },

  addonItemText: {
    fontSize: 14,
    color: '#495057',
    flex: 1,
  },

  addonItemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#28a745',
  },

  // Addon list variants
  addonListVertical: {
    flexDirection: 'column',
  },

  addonListHorizontal: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  // Addon list spacing
  addonListCompact: {
    paddingVertical: 4,
  },

  addonListSpaced: {
    paddingVertical: 12,
  },

  // Addon list states
  addonListEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },

  addonListEmptyText: {
    fontSize: 14,
    color: '#6c757d',
    fontStyle: 'italic',
  },

  // Addon list loading
  addonListLoading: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },

  addonListLoadingText: {
    fontSize: 14,
    color: '#6c757d',
  },

  // AddonItem specific styles
  addonItemContainer: {
    marginBottom: 8,
  },

  addonListItem: {
    backgroundColor: '#ffffff',
    // borderRadius: 8,
    marginBottom: 4,
    // elevation: 1,
    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowOpacity: 0.22,
    // shadowRadius: 2.22,
  },

  checkGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  itemIncluded: {
    // backgroundColor: '#e8f5e8',
    // borderLeftWidth: 4,
    borderLeftColor: '#28a745',
  },

  inclusionSectionCus: {
    backgroundColor: '#fff',
    // borderLeftWidth: 4,
    borderLeftColor: '#6c757d',
  },

  addonListItems: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  isDisable: {
    opacity: 0.5,
  },

  unChecked: {
    width: 16,
    height: 16,
    borderRadius: 4,
    backgroundColor: '#28a745',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  inputAddonC: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },

  // Custom checkbox styles
  customCheckbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },

  checkboxSelected: {
    backgroundColor: '#28a745',
    borderColor: '#28a745',
  },

  checkboxUnselected: {
    backgroundColor: 'transparent',
    borderColor: '#e0e0e0',
  },

  inputBoxInfo: {
    fontSize: 10,
    color: '#dc3545',
    marginRight: 8,
    fontStyle: 'italic',
  },

  checkText: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  noData: {
    opacity: 0.6,
  },

  itemsCoverText: {
    opacity: 1,
  },

  inclusionRider: {
    flex: 1,
  },

  titleSpan: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    // marginBottom: 4,
  },

  addonsDropdownMain: {
    position: 'relative',
  },

  addonDropdownwb: {
    // padding: 4,
    // marginLeft: 8,
  },

  sqrArrow: {
    // width: 16,
    // height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sqrArrowIcons: {
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#6c757d',
  },

  coverInlineBlock: {
    marginTop: 4,
  },

  coverTextBlock: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    // marginTop: 4,
    // backgroundColor: 'red',
  },

  // coverText: {
  //   fontSize: 13,
  //   color: '#666',
  //   marginRight: 0,
  // },

  termText: {
    fontSize: 10,
    color: '#666',
    paddingLeft: 8,
  },

  dotLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  loadingText: {
    fontSize: 12,
    color: '#6c757d',
    fontStyle: 'italic',
  },

  oneLineSection: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },

  addonItemText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },

  includedText: {
    color: '#28a745',
    fontSize: 11,
  },

  optionalText: {
    color: '#dc3545',
    fontSize: 11,
  },

  // MultiAddon specific styles
  multiAddonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },

  addonDropdown: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    // padding: 16,
    // marginTop: 8,
    // elevation: 5,
    width: 200,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },

  dropdownTitle: {
    // marginBottom: 12,
    // paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },

  dropdownTitleText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#333',
  },

  dropdownContainer: {
    // marginBottom: 12,
  },

  dropdownItem: {
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    padding: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },

  // Dropdown variants
  dropdownSmall: {
    padding: 8,
  },

  dropdownMedium: {
    padding: 12,
  },

  dropdownLarge: {
    padding: 16,
  },

  // Dropdown states
  dropdownActive: {
    borderColor: '#007bff',
    backgroundColor: '#e3f2fd',
  },

  dropdownDisabled: {
    backgroundColor: '#f5f5f5',
    borderColor: '#e0e0e0',
    opacity: 0.6,
  },

  dropdownError: {
    borderColor: '#dc3545',
    backgroundColor: '#f8d7da',
  },

  // Dropdown animations
  dropdownSlideIn: {
    transform: [{ translateY: -10 }],
    opacity: 0,
  },

  dropdownSlideOut: {
    transform: [{ translateY: 10 }],
    opacity: 0,
  },

  // Dropdown overlay
  dropdownOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    zIndex: 999,
  },

  // Dropdown list styles
  dropdownList: {
    maxHeight: 200,
    backgroundColor: '#ffffff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#dee2e6',
    marginTop: 4,
  },

  dropdownListItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  dropdownListItemText: {
    fontSize: 14,
    color: '#333',
  },

  dropdownListItemSelected: {
    backgroundColor: '#e3f2fd',
  },

  dropdownListItemSelectedText: {
    color: '#007bff',
    fontWeight: '600',
  },

  // Dropdown search
  dropdownSearch: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },

  dropdownSearchInput: {
    fontSize: 14,
    color: '#333',
    padding: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },

  // Dropdown loading
  dropdownLoading: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dropdownLoadingText: {
    fontSize: 14,
    color: '#6c757d',
    fontStyle: 'italic',
  },

  // Dropdown empty state
  dropdownEmpty: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dropdownEmptyText: {
    fontSize: 14,
    color: '#6c757d',
    fontStyle: 'italic',
  },

  // AddOnModal specific styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },

  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  modalBody: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    maxHeight: '70%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },

  addonClose: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },

  addonCloseText: {
    fontSize: 28,
    color: '#666',
    fontWeight: '300',
    lineHeight: 28,
  },

  addonContainer: {
    marginBottom: 20,
  },

  addonUl: {
    flexDirection: 'column',
  },

  // New addon list item styles
  addonListItem: {
    paddingVertical: 5,
  },

  addonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 7,
  },

  checkboxChecked: {
    backgroundColor: '#4CAF50',
    borderWidth: 0,
  },

  checkboxUnchecked: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },

  checkmark: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },

  addonInfo: {
    flex: 1,
  },

  addonTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  addonName: {
    fontSize: 12,
    fontWeight: '400',
    color: '#1a1a1a',
  },

  coverText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#1a1a1a',
  },

  coverSubtitle: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },

  infoIcon: {
    width: 12,
    height: 12,
    marginLeft: 3,
    tintColor: '#000',
    marginLeft: 5,
  },

  addonPrice: {
    fontSize: 11,
    fontWeight: '500',
    marginLeft: 10,
    color: '#4CAF50',
  },

  includedText: {
    color: '#4CAF50',
  },

  priceText: {
    color: '#4CAF50',
  },

  addonFooter: {
    paddingTop: 16,
  },

  btnAddonSubmit: {
    backgroundColor: '#E85A2C',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },

  btnAddonSubmitText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Keep these for dropdown functionality
  addonsDropdownMain: {
    position: 'relative',
    marginLeft: 8,
  },

  addonDropdownwb: {
    padding: 4,
  },

  sqrArrow: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  sqrArrowIcons: {
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#6c757d',
  },
});

export default styles;
