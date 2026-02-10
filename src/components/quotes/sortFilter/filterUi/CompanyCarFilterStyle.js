import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    // marginBottom: 12,
    // borderWidth: 1,
    // borderColor: '#E5E5E5',
    // borderRadius: 6,
    // backgroundColor: '#FFFFFF',
  },
  filterAccordion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  filterName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333333',
    flex: 1,
  },
  switchContainer: {
    transform: [{ scale: 0.7 }],
  },
});

export default styles;

