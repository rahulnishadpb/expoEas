import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  shadowContainer: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    elevation: 4,
    shadowColor: '#d3e1ea',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  gradientContainer: {
    borderRadius: 12,
    padding: 16,
    overflow: 'hidden',
  },
  cardsRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  divider: {
    width: 1,
    backgroundColor: '#d1d5db',
    marginVertical: 8,
    marginHorizontal: 8,
  },
  iconContainer: {
    width: 50,
    height: 50,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    flexDirection: 'column',
  },
  text: {
    fontSize: 12,
    lineHeight: 18,
    color: '#1a3a5c',
    marginBottom: 6,
  },
  boldText: {
    fontWeight: '700',
    color: '#1a3a5c',
  },
  highlightText: {
    fontWeight: '500',
    color: '#2dd4bf',
  },
  button: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 4,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#3b82f6',
  },
  buttonText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '500',
  },
});

export default styles;
