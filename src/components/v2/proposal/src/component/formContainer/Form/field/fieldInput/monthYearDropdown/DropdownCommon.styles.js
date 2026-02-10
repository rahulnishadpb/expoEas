import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  dropdownContainer: {
    flex: 1,
    position: 'relative',
  },
  dropdown: {
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  leftDropdown: {
    borderRightWidth: 0.5,
    borderRightColor: '#EBEBEB',
    borderBottomLeftRadius: 6,
  },
  rightDropdown: {
    borderLeftWidth: 0.5,
    borderLeftColor: '#EBEBEB',
    borderBottomRightRadius: 6,
  },
  dropdownActive: {
    borderColor: '#56b1fd',
  },
  disabledDropdown: {
    backgroundColor: '#f5f5f5',
  },
  dropdownContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedText: {
    fontSize: 15,
    lineHeight: 18,
    color: '#000',
    fontWeight: '400',
    flex: 1,
    paddingRight: 8,
  },
  disabledText: {
    color: '#999',
  },
  optionsContainer: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    maxHeight: 200,
    zIndex: 9999,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    // Elevation for Android
    elevation: 5,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  selectedOption: {
    backgroundColor: '#f0f8ff',
  },
  optionText: {
    fontSize: 15,
    color: '#333',
  },
  selectedOptionText: {
    color: '#56b1fd',
    fontWeight: '500',
  },
});

export default styles;

