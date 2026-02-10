import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  rangeContainer: {
    marginVertical: 16,
  },
  rangeHead: {
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  numberInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  rangeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  navButtonDisabled: {
    backgroundColor: '#ccc',
  },
  navButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  navButtonTextDisabled: {
    color: '#999',
  },
  rangeInputContainer: {
    flex: 1,
    marginHorizontal: 8,
  },
  sliderTrack: {
    position: 'relative',
    height: 40,
    justifyContent: 'center',
  },
  sliderProgress: {
    position: 'absolute',
    height: 4,
    backgroundColor: '#007bff',
    borderRadius: 2,
    top: 18,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderThumb: {
    backgroundColor: '#007bff',
    width: 20,
    height: 20,
  },
});

export { styles };
