import { StyleSheet } from 'react-native';
import getColors from '../../../utilities/Color';

const colors = getColors();

const styles = StyleSheet.create({
  // Main card styles
  card: {
    borderRadius: 12,
    marginVertical: 10,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: '#bad3fb',
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    padding: 16,
    backgroundColor: '#ffffff',
  },

  // Gradient container
  gradientContainer: {
    padding: 16,
    borderRadius: 12,
  },

  // Header section with title and badge
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    position: 'relative',
  },
  titleContainer: {
    flex: 1,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a365d',
    lineHeight: 22,
    textAlign: 'left',
    paddingRight: 85,
  },
  badgeContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    zIndex: 10,
  },
  logo: {
    width: 80,
    height: 50,
  },

  // List container
  listContainer: {
    marginBottom: 12,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 8,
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
  itemTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a365d',
    lineHeight: 20,
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    marginTop: 2,
  },

  // Button container - centered
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  viewMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.BLUE1,
  },
  buttonText: {
    color: colors.BLUE1,
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
  },
  chevronIcon: {
    color: colors.BLUE1,
    fontSize: 16,
    fontWeight: '600',
  },

  // TnC container - bottom right
  tncContainer: {
    alignItems: 'flex-end',
    marginTop: 4,
  },
  tncText: {
    fontSize: 11,
    color: colors.BLUE1,
    textDecorationLine: 'underline',
  },

  // Modal styles - Bottom Sheet
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingTop: 16,
    maxHeight: '90%',
    width: '100%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  // Modal close button
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 28,
    color: '#000',
    fontWeight: '300',
    lineHeight: 28,
  },

  // Modal header section
  modalHeaderSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 8,
    marginBottom: 20,
    position: 'relative',
  },
  modalTitleContainer: {
    flex: 1,
    marginRight: 12,
    paddingRight: 80,
  },
  modalHeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a365d',
    textAlign: 'left',
    lineHeight: 22,
  },
  modalBadgeContainer: {
    position: 'absolute',
    top: -8,
    right: -8,
    zIndex: 10,
  },
  modalLogo: {
    width: 80,
    height: 50,
  },

  // Modal list
  modalListContainer: {
    maxHeight: 350,
    marginBottom: 12,
  },
  modalListContent: {
    paddingBottom: 8,
  },
  modalListItem: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  modalBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1a365d',
    marginTop: 6,
    marginRight: 10,
    flexShrink: 0,
  },
  modalListItemContent: {
    flex: 1,
  },
  modalItemTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: '#333333',
    lineHeight: 18,
    marginBottom: 2,
  },
  modalItemSubtitle: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },

  // Modal statement
  modalStatementContainer: {
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  modalStatementText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a365d',
    textAlign: 'left',
    lineHeight: 20,
  },

  // Modal TnC
  modalTncContainer: {
    alignItems: 'flex-start',
    paddingTop: 8,
  },
  modalTncText: {
    fontSize: 11,
    color: '#999999',
    fontStyle: 'normal',
    textDecorationLine: 'none',
  },
});

export default styles;
