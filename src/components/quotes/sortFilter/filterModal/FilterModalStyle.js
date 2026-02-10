import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  dialogFilter: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginTop: 50,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  dialogClose: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  filterBody: {
    flex: 1,
    zIndex: 2,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  closeButton: {
    padding: 5,
  },
  closeIcon: {
    width: 17,
    height: 17,
    backgroundColor: '#333333',
    borderRadius: 8.5,
  },
  containerWrapper: {
    flex: 1,
    flexDirection: 'row',
  },
  rightContainer: {
    flex: 1,
    marginRight: 10,
  },
  leftContainer: {
    flex: 1,
    marginLeft: 10,
  },
  filterMenu: {
    flex: 1,
  },
  filterItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  activeFilterItem: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  filterName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
  },
  asterisk: {
    color: '#FF6B6B',
    fontWeight: 'bold',
  },
  filterFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    marginTop: 20,
  },
  resetButton: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    marginRight: 10,
    alignItems: 'center',
  },
  resetText: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  applyButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  applyText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  disabledText: {
    color: '#999999',
  },
});
