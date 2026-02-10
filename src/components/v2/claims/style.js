import {margin, padding} from '../../../utilities/Style';

import getColors from '../../../utilities/Color';

const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: Colors.WHITE,
    },
    header: {
      marginBottom: 16,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#fff', // Ensure contrast on blue background
    },
    subtitle: {
      fontSize: 16,
      color: '#fff',
      marginTop: 4,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      marginTop: 10,
    },
    // ========== CLAIM CARD STYLES ==========
    claimCard: {
      backgroundColor: Colors.WHITE,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#E8EDF5',
      padding: 16,
      marginHorizontal: 16,
      marginBottom: 12,
      ...Platform.select({
        ios: {
          shadowColor: '#64748B',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.06,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    claimCardDisabled: {
      backgroundColor: '#F8FAFC',
      borderColor: '#E2E8F0',
      opacity: 0.85,
    },
    claimCardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    claimCardHeaderLeft: {
      flex: 1,
    },
    claimDivider: {
      height: 1,
      backgroundColor: '#F1F5F9',
      marginVertical: 14,
    },
    claimDetailsSection: {
      flex: 1,
    },
    eligibleBadge: {
      backgroundColor: '#3B82F6',
      alignSelf: 'flex-start',
      borderRadius: 6,
      marginBottom: 12,
    },
    eligibleBadgeText: {
      paddingVertical: 5,
      paddingHorizontal: 10,
      fontSize: 11,
      fontWeight: '600',
      color: Colors.WHITE,
      letterSpacing: 0.2,
    },
    processedBadge: {
      backgroundColor: '#10B981',
      alignSelf: 'flex-start',
      borderRadius: 6,
      marginBottom: 12,
    },
    processedBadgeText: {
      paddingVertical: 5,
      paddingHorizontal: 10,
      fontSize: 11,
      fontWeight: '600',
      color: Colors.WHITE,
      letterSpacing: 0.2,
    },
    insurerLogo: {
      width: 80,
      height: 36,
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingVertical: 10,
    },
    detailRowLast: {
      paddingBottom: 0,
    },
    detailLabel: {
      fontSize: 13,
      fontWeight: '500',
      color: '#94A3B8',
      minWidth: 75,
    },
    detailValue: {
      fontSize: 13,
      fontWeight: '600',
      color: '#1E293B',
      flex: 1,
      textAlign: 'right',
      marginLeft: 16,
      lineHeight: 18,
    },
    claimChevronContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      width: 36,
      height: 36,
      backgroundColor: '#EFF6FF',
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#DBEAFE',
    },
    claimChevronContainerDisabled: {
      backgroundColor: '#F1F5F9',
      borderColor: '#E2E8F0',
    },
    claimChevronIcon: {
      fontSize: 20,
      color: '#3B82F6',
      fontWeight: '600',
    },
    claimChevronDisabled: {
      color: '#94A3B8',
    },

    // Legacy styles (kept for compatibility)
    policyCard: {
      backgroundColor: Colors.WHITE,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: '#EDF2F7',
      padding: 16,
      marginBottom: 12,
    },
    eligibleView: {
      backgroundColor: Colors.BLUE10,
      position: 'absolute',
      top: 0,
      borderTopRightRadius: 50,
      borderBottomRightRadius: 50,
      alignItems: 'center',
      justifyContent: 'center',
    },
    eligibleText: {
      ...padding('1.5%', '2.5%'),
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.WHITE,
    },
    claimView: {
      backgroundColor: Colors.GREEN,
      position: 'absolute',
      top: 0,
      right: 0,
      borderTopLeftRadius: 50,
      borderBottomLeftRadius: 50,
      alignItems: 'center',
      justifyContent: 'center',
    },
    claimText: {
      ...padding('1.5%', '2.5%'),
      fontSize: 12,
      fontWeight: 'bold',
      color: Colors.WHITE,
    },
    logo: {
      width: 80,
      height: 40,
      resizeMode: 'contain',
      alignSelf: 'center',
    },
    details: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 8,
    },
    label: {
      fontWeight: 'bold',
      color: Colors.V2_Text,
      fontSize: 15,
    },
    value: {
      color: Colors.V2_Text,
      fontSize: 12,
    },

    claimHeader: {
      backgroundColor: '#00b8d9', // Equivalent to the linear gradient (single color)
      borderRadius: 10,
      paddingVertical: 22,
      paddingHorizontal: 20,
      marginBottom: 15,
    },

    noDataCard: {
      backgroundColor: Colors.WHITE,
      padding: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    nodataText: {
      fontSize: 18,
      color: Colors.V2_Text,
      marginTop: 10,
    },
    img: {
      height: 270,
      width: 270,
    },
    header: {
      paddingVertical: 10,
    },
    headerText: {
      fontSize: 18,
      fontWeight: '500',
      color: Colors.V2_Text,
    },
    logoContainer: {
      alignSelf: 'flex-end',
      marginTop: 10,
    },
    listContentContainer: {
      padding: 16,
    },
    loaderContainer: {
      marginTop: '65%',
    },
  });
};
export default createStyles;
