import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main compare container
  compareContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // paddingVertical: 8,
    // paddingHorizontal: 12,
    backgroundColor: '#ffffff',
    gap: 8,
  },

  // Selected state
  selectedCompare: {
    // backgroundColor: '#e8f4f8',
    borderColor: '#3498db',
  },

  // Compare circle (checkbox-like)
  compareCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#2a63f6',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  compareCircleSelected: {
    borderColor: '#2a63f6',
    backgroundColor: '#2a63f6',
  },

  compareCircleInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },

  // Compare text
  compareText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#2a63f6',
  },

  compareTextSelected: {
    color: '#2a63f6',
    fontWeight: '600',
  },
});

