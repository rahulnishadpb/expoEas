import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main addons container
  addonsContainer: {
    flexDirection: 'column',
    alignItems: 'left',
    gap: 8,
    flex: 1,
  },

  // Addons label
  addonsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2c3e50',
    marginRight: 8,
  },

  // Addon button
  addonButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  addonButtonText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#007AFF',
  },

  arrowIcon: {
    width: 12,
    height: 12,
    tintColor: '#007AFF',
  },

  // No addons text
  noAddonsText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#95a5a6',
    fontStyle: 'italic',
  },
});

