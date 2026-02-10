import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main container for each limit item
  carDualContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  // Card car value section
  cardCarValue: {
    marginBottom: 8,
  },

  limitName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7f8c8d',
    textTransform: 'uppercase',
  },

  // Value with edit section
  valWithEdit: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  valEditCar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  limitValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2c3e50',
  },

  // Edit button
  editButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },

  editIcon: {
    width: 16,
    height: 16,
    tintColor: '#3498db',
  },

  // Sub max text (min-max range)
  subMax: {
    fontSize: 11,
    fontWeight: '400',
    color: '#95a5a6',
    marginTop: 4,
    marginLeft: 8,
  },

  // Product info loader container
  prodInfoLoader: {
    marginTop: 16,
  },

  // Not available text
  notAvailableText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#95a5a6',
    textAlign: 'center',
    paddingVertical: 20,
  },
});

