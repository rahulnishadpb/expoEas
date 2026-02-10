import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main container
  featureOptionsContainer: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fef7de',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    marginHorizontal: -12,
  },

  // Feature header section
  featureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginBottom: 8,
  },

  featureTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 6,
  },

  featureIcon: {
    width: 16,
    height: 16,
  },

  featureTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: '#2c3e50',
    flex: 1,
  },

  featureDescription: {
    // Additional style for feature description
  },

  // More button section
  moreButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },

  moreButtonText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#007AFF',
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },

  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    paddingBottom: 20,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
  },

  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeButtonText: {
    fontSize: 20,
    fontWeight: '400',
    color: '#7f8c8d',
  },

  modalBody: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  featureItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  featureItemText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#34495e',
    lineHeight: 20,
  },
});

