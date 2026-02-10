import {StyleSheet, Dimensions} from 'react-native';
import getColors from '../../../utilities/Color';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    // Modal Container
    modalContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },

    // Backdrop
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },

    // Bottom Sheet
    bottomSheet: {
      backgroundColor: Colors.WHITE,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingBottom: 20,
      maxHeight: '80%',
    },

    // Handle Bar
    handleBarContainer: {
      alignItems: 'center',
      paddingVertical: 12,
    },
    handleBar: {
      width: 40,
      height: 4,
      backgroundColor: '#E0E0E0',
      borderRadius: 2,
    },

    // Header Section
    headerSection: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 16,
      marginHorizontal: 16,
      borderRadius: 12,
      marginBottom: 16,
    },
    headerSuccess: {
      backgroundColor: '#E8F5E9',
    },
    headerFailed: {
      backgroundColor: '#FFEBEE',
    },

    // Logo
    logoContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 8,
      padding: 8,
      marginRight: 16,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    logoImage: {
      width: 80,
      height: 40,
    },
    logoSkeleton: {
      width: 80,
      height: 40,
      backgroundColor: '#F5F5F5',
      borderRadius: 4,
    },

    // Header Info
    headerInfo: {
      flex: 1,
    },
    planName: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text,
      marginBottom: 4,
    },
    seePolicyButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    seePolicyText: {
      fontSize: 13,
      fontWeight: '500',
      color: Colors.BLUE_D1,
    },
    seePolicyChevron: {
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.BLUE_D1,
      marginLeft: 4,
    },

    // Transaction ID Section
    transactionIdSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingHorizontal: 20,
      paddingBottom: 16,
      borderBottomWidth: 1,
      borderBottomColor: '#F0F0F0',
      marginHorizontal: 16,
    },
    transactionIdLeft: {
      flex: 1,
      marginRight: 16,
    },
    transactionIdLabel: {
      fontSize: 11,
      fontWeight: '400',
      color: '#888',
      marginBottom: 4,
    },
    transactionIdValue: {
      fontSize: 12,
      fontWeight: '500',
      color: Colors.V2_Text,
      marginBottom: 4,
    },
    transactionDate: {
      fontSize: 11,
      fontWeight: '400',
      color: '#888',
    },
    transactionOrderNo: {
      fontSize: 11,
      fontWeight: '500',
      color: Colors.V2_Text,
    },
    statusBadge: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
      backgroundColor: '#F5F5F5',
    },
    statusText: {
      fontSize: 12,
      fontWeight: '600',
    },
    statusSuccess: {
      color: '#2E7D32',
    },
    statusFailed: {
      color: '#C62828',
    },

    // Details Grid
    detailsGrid: {
      paddingHorizontal: 20,
      paddingVertical: 20,
      marginHorizontal: 16,
    },
    detailRow: {
      flexDirection: 'row',
      marginBottom: 20,
    },
    detailItem: {
      flex: 1,
    },
    detailLabel: {
      fontSize: 12,
      fontWeight: '400',
      color: '#888',
      marginBottom: 6,
    },
    detailValue: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text,
    },
    paidWithRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    cardIcon: {
      width: 24,
      height: 16,
      marginRight: 6,
    },

    // Help Button
    helpButton: {
      backgroundColor: Colors.BLUE_D1,
      marginHorizontal: 20,
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
      shadowColor: Colors.BLUE_D1,
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    helpButtonText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
    },
  });
};

export default createStyles;
