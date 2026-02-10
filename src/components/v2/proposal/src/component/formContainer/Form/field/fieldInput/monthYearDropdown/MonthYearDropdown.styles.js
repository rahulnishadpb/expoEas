import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  monthYearDropdown: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#EBEBEB',
    borderRadius: 6,
    paddingTop: 8,
  },
  errorBorder: {
    borderColor: '#f44336',
  },
  dualFloatLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#5e6c84',
    position: 'absolute',
    top: -10,
    left: 10,
    paddingHorizontal: 5,
    backgroundColor: '#fff',
    zIndex: 1,
  },
  dualDropYrMnth: {
    flexDirection: 'row',
    width: '100%',
  },
});

export default styles;

