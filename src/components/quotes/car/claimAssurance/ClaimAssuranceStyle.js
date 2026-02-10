import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Claim badge container
  claimBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
  },

  badgeIcon: {
    width: 20,
    height: 20,
  },

  claimBText: {
    fontSize: 11,
    fontWeight: '600',
  },

  // Modal overlay
  claimModal: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },

  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  claimModalMain: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
    paddingBottom: 20,
  },

  // Top block with image and close button
  clmTopBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },

  floatingImage: {
    width: 75,
    height: 75,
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

  // Modal header
  claimModalHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },

  claimHeaderText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    textAlign: 'center',
  },

  // Modal body
  claimModalBody: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  claimModalUl: {
    paddingBottom: 20,
  },

  // Claim list item
  claimModalLi: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  claimLogoBox: {
    width: 48,
    height: 48,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },

  claimImage: {
    width: 32,
    height: 32,
  },

  claimLeftContent: {
    flex: 1,
  },

  claimMdTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2c3e50',
    lineHeight: 22,
  },
});

