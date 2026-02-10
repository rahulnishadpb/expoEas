import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main loader toolbox
  loaderToolbox: {
    position: 'absolute',
    backgroundColor: '#55637b',
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 10,
    gap: 8,
    borderRadius: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 6,
    width: 227,
    top: 5,
    right: 0,
    zIndex: 2,
  },

  // Image box
  loaderImgbox: {
    width: 18,
    height: 18,
  },

  handIcon: {
    width: 18,
    height: 18,
  },

  // Content section
  loaderContent: {
    flex: 1,
  },

  loaderText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '400',
    marginBottom: 5,
  },

  // Okay button
  btnOkay: {
    fontSize: 12,
    fontWeight: '400',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#ffffff',
    paddingVertical: 3,
    paddingHorizontal: 14,
    borderRadius: 3,
    alignSelf: 'flex-end',
  },

  btnOkayText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#ffffff',
  },
});
