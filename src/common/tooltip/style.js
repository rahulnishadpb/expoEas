import {StyleSheet} from 'react-native';

const createStyles = () => {
  return StyleSheet.create({
  container: {
    position: 'relative',
    minWidth: '80%',
  },
  tooltipContainer: {
    position: 'absolute',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 10,
    borderRadius: 5,
    bottom: '100%',
    right: '85%',
    transform: [{translateX: -50}],
    zIndex: 3,
  },
  tooltipText: {
    color: 'white',
    fontSize: 12,
  },
});
}
export default createStyles;