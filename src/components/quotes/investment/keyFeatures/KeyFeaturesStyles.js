import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    // marginVertical: 12,
  },
  keyFeatureText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  featuresList: {
    marginBottom: 12,
    paddingRight: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    paddingVertical: 4,
    backgroundColor: '#fafdff',
    borderRadius: 4,
    padding: 8,
    borderWidth: 0.8,
    borderColor: '#0e62f90f',
  },
  checkmarkContainer: {
    width: 14,
    height: 14,
    marginRight: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkIcon: {
    fontSize: 11,
    color: '#28a745',
    fontWeight: 'bold',
  },
  featureText: {
    fontSize: 11,
    color: '#333',
    fontWeight: '400',
  },
  moreButton: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  moreButtonText: {
    color: '#007bff',
    fontSize: 14,
    fontWeight: '400',
  },
});

export { styles };
