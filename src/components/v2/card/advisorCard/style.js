import {Platform, StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    // Screen container
    screenContainer: {
      flex: 1,
      backgroundColor: '#F5F8FC',
    },

    // ========== PROFILE SECTION ==========
    profileSection: {
      backgroundColor: Colors.BLUE1,
      paddingVertical: 8,
      marginHorizontal: 16,
      alignItems: 'center',
      borderRadius: 20,
      ...Platform.select({
        ios: {
          shadowColor: '#1E40AF',
          shadowOffset: {width: 0, height: 4},
          shadowOpacity: 0.2,
          shadowRadius: 12,
        },
        android: {
          elevation: 6,
        },
      }),
    },
    profileImageContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 8,
    },
    profileImageRing: {
      width: 92,
      height: 92,
      borderRadius: 46,
      borderWidth: 2,
      borderColor: 'rgba(255, 255, 255, 0.3)',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      paddingVertical: 8,
    },
    profileImgWrapper: {
      width: 76,
      height: 76,
      borderRadius: 38,
      backgroundColor: Colors.WHITE,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    profileImg: {
      height: 68,
      width: 68,
      borderRadius: 34,
    },
    adText: {
      color: Colors.WHITE,
      fontSize: 16,
      fontWeight: '600',
      textAlign: 'center',
      paddingVertical: 4
    },

    // ========== VERIFICATION BADGE ==========
    headingSection: {
      backgroundColor: '#EDF7ED',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 10,
      paddingHorizontal: 14,
      marginHorizontal: 16,
      marginTop: 10,
      marginBottom: 16,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#C8E6C9',
    },
    spokeText: {
      fontSize: 11,
      textAlign: 'center',
      fontWeight: '500',
      color: '#2E7D32',
      marginHorizontal: 6,
    },
    icons2: {
      height: 14,
      width: 14,
    },

    // ========== LIST HEADER ==========
    listHeaderContainer: {
      width: '100%',
    },

    // ========== DETAILS SECTION ==========
    detailsSection: {
      paddingTop: 0,
      paddingBottom: 20,
    },
    detailsGrid: {
      justifyContent: 'space-between',
    },

    // ========== TABLE VIEW STYLES ==========
    tableWrapper: {
      marginHorizontal: 16,
      marginTop: 8,
    },
    tableHeader: {
      paddingHorizontal: 4,
      paddingBottom: 12,
    },
    tableHeaderText: {
      fontSize: 13,
      fontWeight: '700',
      color: '#475569',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    tableContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 20,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#E2E8F0',
      ...Platform.select({
        ios: {
          shadowColor: '#334155',
          shadowOffset: {width: 0, height: 8},
          shadowOpacity: 0.1,
          shadowRadius: 24,
        },
        android: {
          elevation: 6,
        },
      }),
    },
    tableRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.WHITE,
      borderBottomWidth: 1,
      borderBottomColor: '#F1F5F9',
    },
    tableRowLast: {
      borderBottomWidth: 0,
    },
    tableRowAccent: {
      width: 3,
      alignSelf: 'stretch',
    },
    tableRowContent: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
      paddingHorizontal: 14,
    },
    tableRowLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    tableIconWrapper: {
      width: 36,
      height: 36,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    tableIcon: {
      height: 18,
      width: 18,
      resizeMode: 'contain',
    },
    tableLabel: {
      fontSize: 14,
      color: '#334155',
      fontWeight: '500',
    },
    tableContent: {
      fontSize: 14,
      color: '#0F172A',
      fontWeight: '600',
      textAlign: 'right',
      maxWidth: '45%',
    },

    // ========== ADVISOR CARD (List Item) ==========
    cardContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 14,
      marginHorizontal: 16,
      marginVertical: 5,
      padding: 14,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#EDF2F7',
      ...Platform.select({
        ios: {
          shadowColor: '#94A3B8',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    indexBadge: {
      width: 44,
      height: 44,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1.5,
    },
    indexText: {
      fontSize: 17,
      fontWeight: '700',
    },
    contentSection: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginLeft: 14,
    },
    agentSection: {
      flex: 1,
      justifyContent: 'center',
    },
    agentName: {
      fontSize: 15,
      fontWeight: '600',
      color: '#1E293B',
      marginBottom: 4,
    },
    dateText: {
      fontSize: 12,
      fontWeight: '400',
      color: '#94A3B8',
    },
    productSection: {
      alignItems: 'flex-end',
      justifyContent: 'center',
      marginLeft: 12,
    },
    productName: {
      fontSize: 13,
      fontWeight: '500',
      color: '#475569',
      marginBottom: 6,
    },
    typeBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#EFF6FF',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 8,
    },
    typeIcon: {
      height: 13,
      width: 13,
      marginRight: 5,
    },
    typeText: {
      fontSize: 11,
      fontWeight: '600',
      color: Colors.BLUE_D1,
    },
    chevronContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      marginLeft: 8,
      width: 28,
      height: 28,
    },
    chevronIcon: {
      fontSize: 26,
      color: '#3B82F6',
      fontWeight: '600',
      lineHeight: 28,
      textAlign: 'center',
    },

    // ========== LEGACY STYLES (Compatibility) ==========
    cardRowSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    countSection: {
      borderRadius: 6,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#EEF4FF',
      paddingHorizontal: 8,
      paddingVertical: 4,
    },
    countText: {
      color: Colors.BLUE_D1,
      fontSize: 16,
      fontWeight: '700',
      textAlign: 'center',
    },
    cardSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    nameText: {
      fontSize: 13,
      fontWeight: '600',
      color: '#1E293B',
    },
    Text: {
      fontSize: 10,
      fontWeight: '400',
      color: '#64748B',
      marginTop: 6,
    },
    section1: {
      marginRight: 12,
      justifyContent: 'space-between',
    },
    Text11: {
      fontSize: 10,
      fontWeight: '400',
      color: '#64748B',
      marginTop: 4,
    },
    detailsRow: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginVertical: 8,
    },
    designationText: {
      color: '#1E293B',
      fontSize: 12,
      fontWeight: '500',
      textAlign: 'center',
      marginVertical: 4,
    },
    rowSection: {
      paddingHorizontal: 4,
      marginLeft: 12,
    },
    Text1: {
      fontSize: 10,
      color: '#64748B',
      marginBottom: 4,
    },
    Text2: {
      fontSize: 12,
      color: '#1E293B',
      fontWeight: '500',
    },
    Img: {
      height: 12,
      width: 12,
      marginRight: 4,
    },
    ImgTextSection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    callText: {
      fontSize: 10,
      fontWeight: '400',
      color: '#64748B',
      lineHeight: 14,
    },
    center: {
      justifyContent: 'center',
    },
  });
};

export default createStyles;
