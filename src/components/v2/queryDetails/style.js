import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    queryMainContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    scrollContainer: {
      flex: 1,
      backgroundColor: Colors.WHITE,
      paddingHorizontal: 16,
    },
    cardWrapper: {
      position: 'relative',
      marginHorizontal: 0,
      marginTop: 30,
    },
    cardContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 12,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
      zIndex: 2,
    },
    categoryBadge: {
      position: 'absolute',
      alignSelf: 'flex-start',
      top: -20,
      left: 3,
      borderTopLeftRadius: 4,
      borderTopRightRadius: 4,
    },
    categoryBadgeText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.V2_Text,
      padding: 3,
    },
    mainQueryCard: {
      backgroundColor: Colors.WHITE,
      borderRadius: 12,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowRadius: 4,
      elevation: 3,
      zIndex: 2,
      borderWidth: 1,
      borderColor: Colors.CARD_BORDER,
    },
    queryTitle: {
      fontSize: 14,
      fontWeight: 'bold',
      color: Colors.V2_Text,
      marginBottom: 8,
    },
    queryCardContent: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },

    // Logo section styles
    providerSection: {
      backgroundColor: 'white',
      borderRadius: 7,
      padding: 8,
      width: 120,
      marginRight: 30,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    providerLogo: {
      width: 110,
      height: 50,
    },

    // Details section styles
    detailsSection: {
      flex: 1,
      justifyContent: 'space-between',
    },
    detailsContent: {
      flex: 1,
    },
    planNameText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginBottom: 8,
      lineHeight: 22,
    },
    ticketIdText: {
      fontSize: 12,
      color: Colors.V2_Text,
      marginBottom: 12,
    },

    // Status button styles
    statusButtonContainer: {
      backgroundColor: '#E8F5E8',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      alignSelf: 'flex-start',
      marginBottom: 8,
    },
    statusButtonText: {
      fontSize: 14,
      fontWeight: '500',
      color: '#2E7D32',
      textAlign: 'center',
    },

    // Chevron styles
    chevronContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 8,
      alignSelf: 'flex-start',
      marginTop: 4,
    },
    chevronIcon: {
      fontSize: 20,
      color: '#007AFF',
      fontWeight: 'bold',
    },

    // Query details card styles
    queryDetailsCard: {
      backgroundColor: Colors.WHITE,
      borderRadius: 12,
      marginTop: 16,
      marginBottom: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },

      shadowRadius: 4,
      elevation: 3,
      borderWidth: 1,
      borderColor: Colors.CARD_BORDER,
    },
    queryDetailsHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: '#E5E5E5',
    },
    queryDetailsTitle: {
      fontSize: 14,
      fontWeight: 'bold',
      color: Colors.V2_Text,
    },
    expandIcon: {
      fontSize: 16,
      color: Colors.V2_Text,
    },
    queryDetailsContent: {
      padding: 16,
    },
    detailsGrid: {
      marginBottom: 16,
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: '#F0F0F0',
    },
    detailLabel: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.V2_Text,
      flex: 1,
    },
    detailValue: {
      fontSize: 14,
      color: Colors.V2_Text,
      flex: 1,
      textAlign: 'right',
    },
    commentSection: {
      marginBottom: 16,
    },
    commentLabel: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.V2_Text,
      marginBottom: 8,
    },
    commentContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 8,
      padding: 12,
      borderWidth: 1,
      borderColor: Colors.CARD_BORDER,
    },
    commentText: {
      fontSize: 14,
      color: Colors.V2_Text,
      lineHeight: 20,
    },
    readMoreText: {
      color: '#007AFF',
      fontWeight: '500',
    },

    // Attachments section styles
    attachmentsSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 8,
    },
    attachmentsLabel: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.V2_Text,
    },
    attachmentsValue: {
      fontSize: 14,
      color: Colors.V2_Text,
    },
  });
};

export default createStyles;
