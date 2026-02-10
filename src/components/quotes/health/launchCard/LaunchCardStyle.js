import { StyleSheet, Platform } from 'react-native';

const createStyles = (Colors) => StyleSheet.create({
  cardLaunched: {
    position: 'relative',
    margin: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#bad3fb',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: Colors.BLACK || '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  gradientContainer: {
    padding: 16,
    borderRadius: 12,
    position: 'relative',
  },
  badgeContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
  },
  badgeImage: {
    width: 80,
    height: 50,
  },
  listContainer: {
    marginBottom: 5,
    marginTop: 8,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1a365d',
    marginTop: 6,
    marginRight: 10,
  },
  listItemContent: {
    flex: 1,
  },
  launchTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a365d',
    lineHeight: 20,
  },
  launchSubTitle: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
    marginTop: 2,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.BOTTOM_BORDER,
    borderRadius: 4,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: Colors.WHITE || '#FFFFFF',
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.BOTTOM_BORDER,
    marginRight: 4,
  },
  chevronIcon: {
    color: Colors.BOTTOM_BORDER,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default createStyles;

