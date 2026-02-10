import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 8,
  },
  wrapper: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  linkContainer: {
    width: '100%',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
});

export default styles;
