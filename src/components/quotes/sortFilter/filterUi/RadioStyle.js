import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  headerStrong: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  filterWrapper: {
    marginBottom: 8,
  },
  radioList: {
    flexDirection: 'column',
  },
  radioItem: {
    marginBottom: 8,
  },
  radioFilter: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  activeBlock: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  radioLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioFill: {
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
  radioFillActive: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF',
  },
  radioText: {
    fontSize: 14,
    color: '#333333',
    flex: 1,
  },
  radioTextActive: {
    color: '#007AFF',
    fontWeight: '500',
  },
});
