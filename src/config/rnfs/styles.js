import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  viewStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textTransform: 'capitalize',
  },
  padding8: {
    padding: 8,
  },
  marginTop10: {
    marginTop: 10,
  },
  optionContainer: {
    flexDirection: 'row',
    padding: 20,
  },
  optionImage: {
    height: 30,
    width: 30,
  },
  optionText: {
    alignSelf: 'center',
  },
  rightIconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.5,
  },
  rightIcon: {
    alignSelf: 'flex-end',
  },
});

export default styles;
