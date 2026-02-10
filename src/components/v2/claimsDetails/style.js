import getColors from '../../../utilities/Color';

const {StyleSheet, Platform} = require('react-native');

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    // ========== CONTAINER ==========
    container: {
      flex: 1,
      backgroundColor: Colors.WHITE,
    },
    keyboardView: {
      flex: 1,
    },
    scrollContent: {
      padding: 16,
    },
    policyCardContainer: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
    },
    formContainer: {
      flex: 1,
    },
    listContent: {
      paddingTop: 4,
      paddingBottom: 120, // Reduced from 120 to match sticky footer height
    },
    stickyFooter: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      paddingHorizontal: 16,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: '#E8EDF5',
    },

    // ========== POLICY CARD ==========
    policyCard: {
      backgroundColor: Colors.WHITE,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: '#E8EDF5',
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
    logoContainer: {
      marginBottom: 8,
    },
    logo: {
      width: 90,
      height: 40,
    },
    divider: {
      height: 1,
      backgroundColor: '#F1F5F9',
      marginVertical: 12,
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
      fontSize: 14,
      fontWeight: '600',
      color: '#64748B',
      minWidth: 70,
    },
    detailValue: {
      fontSize: 14,
      fontWeight: '600',
      color: '#1E293B',
      flex: 1,
      textAlign: 'right',
      marginLeft: 16,
    },

    // ========== STEPS CARD ==========
    stepsCard: {
      backgroundColor: Colors.WHITE,
      borderRadius: 16,
      padding: 18,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: '#E8EDF5',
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
    stepItem: {
      flexDirection: 'row',
    },
    stepIndicator: {
      alignItems: 'center',
      marginRight: 14,
    },
    stepNumberCircle: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: '#EFF6FF',
      borderWidth: 2,
      borderColor: '#DBEAFE',
      justifyContent: 'center',
      alignItems: 'center',
    },
    stepNumberText: {
      fontSize: 14,
      fontWeight: '700',
      color: '#3B82F6',
    },
    stepConnector: {
      width: 2,
      flex: 1,
      backgroundColor: '#E2E8F0',
      marginVertical: 6,
      minHeight: 30,
    },
    stepContent: {
      flex: 1,
      paddingBottom: 20,
    },
    stepText: {
      fontSize: 14,
      color: '#475569',
      lineHeight: 20,
    },
    actionButton: {
      backgroundColor: '#3B82F6',
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: 8,
      marginTop: 12,
      alignSelf: 'flex-start',
    },
    actionButtonText: {
      color: Colors.WHITE,
      fontSize: 13,
      fontWeight: '600',
    },

    // ========== NOTE CARD ==========
    noteCard: {
      backgroundColor: '#FFFBEB',
      borderRadius: 12,
      padding: 14,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: '#FEF3C7',
    },
    noteText: {
      fontSize: 13,
      color: '#92400E',
      lineHeight: 20,
    },
    noteBold: {
      fontWeight: '700',
    },

    // ========== TERMS ==========
    termsContainer: {
      paddingVertical: 12,
      alignItems: 'center',
    },
    termsText: {
      fontSize: 13,
      color: '#64748B',
      textAlign: 'center',
    },
    termsLink: {
      color: '#3B82F6',
      fontWeight: '600',
    },

    // ========== LEGACY (for ClaimsDetailsForm compatibility) ==========
    stepsContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: '#E8EDF5',
    },
    stepWrapper: {
      flexDirection: 'column',
    },
    stepNumberWrapper: {
      alignItems: 'center',
      marginRight: 10,
    },
    stepNumber: {
      fontSize: 14,
      fontWeight: '700',
      color: '#3B82F6',
      width: 32,
      height: 32,
      borderRadius: 16,
      textAlign: 'center',
      lineHeight: 32,
      backgroundColor: '#EFF6FF',
    },
    dottedLine: {
      width: 2,
      height: 30,
      backgroundColor: '#E2E8F0',
      marginVertical: 5,
    },
    dottedLineLast: {
      width: 2,
      height: 0,
    },
    bold: {
      fontWeight: '700',
    },
    button: {
      backgroundColor: '#3B82F6',
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: 8,
      marginVertical: 10,
      alignSelf: 'flex-start',
    },
    buttonText: {
      color: Colors.WHITE,
      fontSize: 13,
      fontWeight: '600',
    },
    noteContainer: {
      backgroundColor: '#FFFBEB',
      borderRadius: 12,
      padding: 14,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: '#FEF3C7',
    },
    eligibleView: {
      backgroundColor: '#3B82F6',
      position: 'absolute',
      top: 0,
      left: 0,
      borderTopRightRadius: 50,
      borderBottomRightRadius: 50,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2,
    },
    eligibleText: {
      paddingVertical: 5,
      paddingHorizontal: 12,
      fontSize: 11,
      fontWeight: '600',
      color: Colors.WHITE,
    },
    details: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 8,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: '#64748B',
    },
    value: {
      fontSize: 14,
      fontWeight: '600',
      color: '#1E293B',
    },
    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 200,
    },
    sectionLabelContainer: {
      alignSelf: 'center',
    },
    sectionHeaderContainer: {
      paddingHorizontal: 24,
      paddingVertical: 16,
      backgroundColor: '#F8FAFC',
    },
    sectionHeaderText: {
      fontSize: 16,
      fontWeight: '700',
      color: '#1E293B',
    },
    headerText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#1E293B',
      marginBottom: 16,
      marginTop: 8,
      paddingHorizontal: 16,
      lineHeight: 22,
    },
    NoncompoundInput: {
      marginHorizontal: 12,
      marginVertical: 8,
    },
    accordionWrapper: {
      backgroundColor: Colors.WHITE,
      borderRadius: 12,
      marginBottom: 12,
      marginHorizontal: 16,
      borderWidth: 1,
      borderColor: '#E8EDF5',
      overflow: 'hidden',
      ...Platform.select({
        ios: {
          shadowColor: '#64748B',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    fieldContainer: {
      paddingHorizontal: 24,
      backgroundColor: Colors.WHITE,
    },
  });
};

export default createStyles;
