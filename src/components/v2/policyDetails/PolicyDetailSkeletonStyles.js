import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const createSkeletonStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    // Container styles
    rowContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    gridContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginTop: 12,
    },
    gridItem: {
      width: '45%',
      marginBottom: 12,
    },
    gridItemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    trackStatusContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: '2.5%',
      marginTop: 12,
    },
    trackStatusItem: {
      alignItems: 'center',
      width: '33%',
    },

    // Specific skeleton component styles
    productNameContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    actionButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: 20,
    },
    actionButtonItem: {
      width: '45%',
      height: 60,
      borderRadius: 8,
    },
    policyDetailsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
    },
    policyDetailsLogo: {
      width: 60,
      height: 60,
      borderRadius: 8,
      marginRight: 12,
    },
    policyDetailsText: {
      width: '50%',
      height: 20,
      borderRadius: 4,
    },
    policyItemsContainer: {
      marginBottom: 20,
    },
    policyItemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    policyItemLabel: {
      width: '30%',
      height: 16,
      borderRadius: 4,
    },
    policyItemValue: {
      width: '40%',
      height: 16,
      borderRadius: 4,
    },

    // Member details styles
    memberDetailsContainer: {
      marginBottom: 20,
    },
    memberDetailsLabel: {
      width: '40%',
      height: 20,
      borderRadius: 4,
      marginBottom: 12,
    },
    memberDetailsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    memberDetailsItem: {
      width: '45%',
      marginBottom: 12,
    },
    memberDetailsItemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    memberDetailsItemLabel: {
      width: '40%',
      height: 14,
      borderRadius: 4,
      marginBottom: 4,
    },
    memberDetailsItemValue: {
      width: '50%',
      height: 16,
      borderRadius: 4,
    },

    // Payment summary styles
    paymentSummaryContainer: {
      marginBottom: 20,
    },
    paymentSummaryLabel: {
      width: '50%',
      height: 20,
      borderRadius: 4,
      marginBottom: 12,
    },
    paymentSummaryGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    paymentSummaryItem: {
      width: '45%',
      marginBottom: 12,
    },
    paymentSummaryItemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    paymentSummaryItemLabel: {
      width: '40%',
      height: 14,
      borderRadius: 4,
      marginBottom: 4,
    },
    paymentSummaryItemValue: {
      width: '50%',
      height: 16,
      borderRadius: 4,
    },

    // Track status styles
    trackStatusMainContainer: {
      marginBottom: 20,
    },
    trackStatusLabel: {
      width: '40%',
      height: 20,
      borderRadius: 4,
      marginBottom: 12,
    },
    trackStatusItemContainer: {
      alignItems: 'center',
      width: '33%',
    },
    trackStatusIcon: {
      width: 24,
      height: 24,
      borderRadius: 12,
      marginBottom: 8,
    },
    trackStatusText: {
      width: '80%',
      height: 14,
      borderRadius: 4,
    },

    // Show more button styles
    showMoreContainer: {
      alignItems: 'center',
      marginVertical: 16,
    },
    showMoreButton: {
      width: 100,
      height: 20,
      borderRadius: 4,
      marginRight: 8,
    },
    showMoreIcon: {
      width: 16,
      height: 16,
      borderRadius: 8,
    },

    // Divider styles
    dividerLine: {
      height: 1,
      backgroundColor: Colors.GRAY_LINE || '#E0E0E0',
      marginVertical: 16,
    },

    // Loading states
    loadingContainer: {
      opacity: 0.7,
    },
    shimmerContainer: {
      backgroundColor: Colors.SKELETON_BACKGROUND || '#F0F0F0',
    },

    // Responsive styles
    responsiveGridItem: {
      width: '45%',
      marginBottom: 12,
    },
    responsiveTrackStatusItem: {
      alignItems: 'center',
      width: '33%',
    },

    // Animation styles
    fadeIn: {
      opacity: 1,
    },
    fadeOut: {
      opacity: 0,
    },
  });
};

export default createSkeletonStyles;
