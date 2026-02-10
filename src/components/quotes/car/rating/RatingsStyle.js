import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Floating badge container
  floatBadgeTop: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffd700',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    position: 'absolute',
    top: 8,
    right: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
    gap: 4,
    zIndex: 10,
  },

  // Star icon
  starIcon: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },

  // Rating text
  ratingText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
});

