import { StyleSheet, Platform } from 'react-native';
import getColors from '../../../../utilities/Color';

const Colors = getColors();

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  popup: {
    backgroundColor: Colors.WHITE || '#FFFFFF',
    borderRadius: 12,
    width: '90%',
    maxWidth: 500,
    ...Platform.select({
      ios: {
        shadowColor: Colors.BLACK || '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  content: {
    padding: 20,
  },
  textContainer: {
    marginBottom: 20,
  },
  message: {
    fontSize: 16,
    color: Colors.V2_Text || Colors.BLACK || '#333333',
    lineHeight: 24,
    marginBottom: 12,
  },
  highlight: {
    fontWeight: '700',
    color: Colors.BLUE10 || '#007AFF',
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.V2_Text || Colors.BLACK || '#333333',
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimary: {
    backgroundColor: Colors.BLUE10 || '#007AFF',
  },
  buttonSecondary: {
    backgroundColor: Colors.WHITE || '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.BLUE10 || '#007AFF',
  },
  buttonTextPrimary: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.WHITE || '#FFFFFF',
  },
  buttonTextSecondary: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.BLUE10 || '#007AFF',
  },
});

export default styles;

