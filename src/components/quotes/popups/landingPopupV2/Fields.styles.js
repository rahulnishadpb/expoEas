import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Dropdown styles
  dropdownContainer: {
    width: '100%',
  },
  dropdownLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  inputControlSelect: {
    position: 'relative',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
  },
  focused: {
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  valueSelected: {
    borderColor: '#28a745',
  },
  labelControl: {
    position: 'absolute',
    top: -8,
    left: 12,
    backgroundColor: '#fff',
    paddingHorizontal: 4,
    fontSize: 12,
    color: '#666',
    zIndex: 1,
  },
  selectButton: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  selectText: {
    fontSize: 16,
    color: '#333',
  },

  // Input styles
  inputControlFm: {
    position: 'relative',
    marginBottom: 10,
  },
  stickPlaceholder: {
    paddingLeft: 60,
  },
  aedLabel: {
    position: 'absolute',
    left: 12,
    top: 12,
    fontSize: 14,
    color: '#666',
    zIndex: 1,
  },
  inputSingle: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    minHeight: 48,
  },

  // Email input styles
  inputEmail: {
    position: 'relative',
    marginBottom: 6,
  },
  floatingIcon: {
    position: 'absolute',
    left: 12,
    top: 12,
    width: 23,
    height: 23,
    zIndex: 1,
  },
  inputEmailField: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    paddingLeft: 45,
    fontSize: 16,
    backgroundColor: '#fff',
    minHeight: 48,
  },
  inputEmailLabel: {
    position: 'absolute',
    top: -8,
    left: 12,
    backgroundColor: '#fff',
    paddingHorizontal: 4,
    fontSize: 12,
    color: '#666',
    zIndex: 1,
  },

  // Tabs styles
  tabsBlock: {
    marginBottom: 16,
  },
  fontColor: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },

  // Slider styles
  intBody: {
    marginBottom: 16,
  },

  // Checkbox styles
  numberCheckField: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  numberCheckLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
    marginBottom: 12,
    paddingVertical: 8,
  },

  // Age input styles
  ageMainBlock: {
    marginBottom: 0,
  },
  ageField: {
    marginBottom: 6,
  },
  floatIcon: {
    width: 23,
    height: 24,
    marginBottom: 8,
  },

  // Radio styles
  trmSelect: {
    marginBottom: 6,
  },
  h4: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },

  // Button styles
  btnSubmit: {
    backgroundColor: '#f26722',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Modal row styles
  modalRow: {
    marginBottom: 16,
  },

  // Common utility styles
  w100: {
    width: '100%',
  },
  pRelative: {
    position: 'relative',
  },
  pAbsolute: {
    position: 'absolute',
  },
  flexRow: {
    flexDirection: 'row',
  },
  flexColumn: {
    flexDirection: 'column',
  },
  alignItemsCenter: {
    alignItems: 'center',
  },
  justifyContentCenter: {
    justifyContent: 'center',
  },
  justifyContentSpaceBetween: {
    justifyContent: 'space-between',
  },
  marginBottom16: {
    marginBottom: 16,
  },
  marginBottom8: {
    marginBottom: 8,
  },
  padding16: {
    padding: 16,
  },
  padding8: {
    padding: 8,
  },
  borderRadius8: {
    borderRadius: 8,
  },
  borderWidth1: {
    borderWidth: 1,
  },
  borderColorGray: {
    borderColor: '#ddd',
  },
  backgroundColorWhite: {
    backgroundColor: '#fff',
  },
  colorGray: {
    color: '#666',
  },
  colorDark: {
    color: '#333',
  },
  fontSize14: {
    fontSize: 14,
  },
  fontSize16: {
    fontSize: 16,
  },
  fontWeight500: {
    fontWeight: '500',
  },
  fontWeight600: {
    fontWeight: '600',
  },

  // HTML content styles
  htmlContainer: {
    paddingVertical: 5,
  },
  modalHeading: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
    paddingVertical: 5,
  },
  htmlInfoText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalRow: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  splashPopupHealth: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  }
});
