import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  dialogHeaderBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  dialogHeaderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
  },
  closeButton: {
    padding: 8,
  },
  closeIcon: {
    width: 10,
    height: 10,
  },
  dialogMainBody: {
    flex: 1,
    padding: 16,
  },
  dialogMainBodyScroll: {
    flex: 1,
  },
  coPaymentDropdown: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  dropdownItems: {
    padding: 12,
  },
  labelHtmlfor: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  labelPlaceholder: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
    flex: 1,
  },
  dropSelectValue: {
    fontSize: 12,
    color: '#007AFF',
    marginRight: 8,
  },
  labelArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#666666',
  },
  dropdownItemsMn: {
    marginTop: 8,
  },
  dropdownMnInner: {
    marginBottom: 8,
  },
  radioWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#CCCCCC',
    backgroundColor: '#FFFFFF',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedRadio: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF',
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  coPayItemTitle: {
    fontSize: 14,
    color: '#333333',
    flex: 1,
  },
  selectedText: {
    color: '#007AFF',
    fontWeight: '500',
  },
  dialogBackdropClose: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  // Dynamic modal styles based on filterSortMasterId
  modal12: {
    // Add specific styles for modal with filterSortMasterId 12
  },
  modal28: {
    // Add specific styles for modal with filterSortMasterId 28
  },
});
