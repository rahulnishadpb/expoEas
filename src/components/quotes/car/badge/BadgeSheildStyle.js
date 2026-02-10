import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Badge container
  protactBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#ecf3fe',
    paddingVertical: 5,
    paddingRight: 10,
    paddingLeft: 30,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 0,
    position: 'relative',
  },

  bdgIcon: {
    position: 'absolute',
    left: -10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  diamondIcon: {
    width: 30,
    height: 30,
  },

  protactBText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#000',
  },

  arrowIcon: {
    width: 12,
    height: 12,
    marginLeft: 4,
  },

  // Modal overlay
  modalOverlay: {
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

  modalMain: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
    paddingBottom: 20,
  },

  // Modal header
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },

  modalHeaderText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    flex: 1,
    paddingRight: 10,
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

  // Modal body
  modalBody: {
    paddingHorizontal: 12,
    paddingTop: 12,
  },

  modalUl: {
    paddingBottom: 20,
  },

  // Feature list item
  modalLi: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  logoBox: {
    width: 48,
    height: 48,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },

  featureImage: {
    width: 32,
    height: 32,
  },

  leftContent: {
    flex: 1,
  },

  // Title with collapse
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // marginBottom: 8,
  },

  mdTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    flex: 1,
    paddingRight: 10,
    lineHeight: 28,
  },

  collapseButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  collapseButtonExpanded: {
    transform: [{ rotate: '180deg' }],
  },

  dropdownArrow: {
    width: 8,
    height: 8,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: '#000',
    transform: [{ rotate: '45deg' }],
    // marginTop: -2,
  },

  // Expanded content
  itemsCollapse: {
    marginTop: 8,
  },

  descriptionContainer: {
    marginBottom: 12,
  },

  descriptionItem: {
    // marginBottom: 8,
  },

  mdDescription: {
    fontSize: 13,
    fontWeight: '400',
    color: '#34495e',
    lineHeight: 20,
  },

  // Details list
  mdDetails: {
    marginTop: 8,
  },

  detailItem: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingLeft: 12,
    paddingVertical: 4,
    position: 'relative',
  },

  detailText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#34495e',
    lineHeight: 20,
    flex: 1,
  },

  linkText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#3498db',
    textDecorationLine: 'underline',
  },

  // Bullet point for details
  bulletPoint: {
    position: 'absolute',
    left: 0,
    top: 6,
    fontSize: 12,
    color: '#7f8c8d',
  },
});

