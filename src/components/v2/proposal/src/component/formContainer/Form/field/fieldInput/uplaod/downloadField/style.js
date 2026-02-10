import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  downloadField: {
    position: 'relative',
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#999fad',
    borderRadius: 5,
    paddingVertical: 12,
    paddingHorizontal: 15,
    minHeight: 48,
  },
  
  downloadInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  
  labelContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  
  labelDownload: {
    fontSize: 14,
    color: '#4a4a4a',
    fontWeight: '400',
  },
  
  labelStrong: {
    fontSize: 14,
    color: '#4a4a4a',
    fontWeight: '400',
  },
  
  uploadIcon: {
    width: 20,
    height: 20,
    transform: [{ rotate: '180deg' }],
  },
});

export default styles;

