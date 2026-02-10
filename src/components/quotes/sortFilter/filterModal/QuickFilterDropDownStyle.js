import { StyleSheet, Dimensions } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const MODAL_MAX_HEIGHT = SCREEN_HEIGHT * 0.8;
const FOOTER_HEIGHT = 70; // Approximate footer height with padding
const SCROLLVIEW_MAX_HEIGHT = MODAL_MAX_HEIGHT - FOOTER_HEIGHT;

export const styles = StyleSheet.create({
  containerResetAll: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  iconFilter: {
    marginRight: 8,
  },
  resetButtonText: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
  },
  formWrapper: {
    marginBottom: 12,
  },
  formWrapperActive: {
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 8,
    padding: 8,
  },
  dropdownContainer: {
    position: 'relative',
  },
  dropArrow: {
    position: 'absolute',
    right: 12,
    top: '50%',
    marginTop: -4,
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#666666',
  },
  inputDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  textWid: {
    fontSize: 14,
    color: '#333333',
    flex: 1,
  },
  displayName: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 8,
  },
  displayCheckbox: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContainer: {
    width: '100%',
    maxWidth: 500,
    maxHeight: '80%',
    minHeight: 200,
    borderRadius: 12,
    flex: 1,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: 'column',
    overflow: 'hidden',
  },
  modalInner: {
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'column',
    flex: 1,
  },
  modalBody: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    maxHeight: SCROLLVIEW_MAX_HEIGHT,
  },
  modalBodyContent: {
    paddingBottom: 10,
  },
  modalFooter: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  applyButton: {
    paddingVertical: 12,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  applyButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  applyButtonTextDisabled: {
    color: '#999999',
  },
  backdropClose: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sliderLoader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

