import { StyleSheet } from 'react-native';
import getColors from '../../../../utilities/Color';
import { padding } from '../../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();
  
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.WHITE || '#FFFFFF',
      marginTop: 16,
      marginHorizontal: 16,
      borderRadius: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      paddingBottom: 16,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 300,
      backgroundColor: Colors.WHITE || '#FFFFFF',
      marginTop: 16,
      marginHorizontal: 16,
      borderRadius: 16,
    },
    
    // Tabs
    tabsContainer: {
      flexDirection: 'row',
      backgroundColor: Colors.LIGHT_GRAY || '#F5F5F5',
      borderRadius: 12,
      padding: 4,
      margin: 16,
      marginBottom: 12,
    },
    tab: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    activeTab: {
      backgroundColor: Colors.WHITE || '#FFFFFF',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    tabText: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.GRAY_TEXT || '#666666',
    },
    activeTabText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.V2_Text || '#000000',
    },
    
    // List
    listContent: {
      paddingHorizontal: 16,
      paddingBottom: 8,
    },
    leaderboardItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.LIGHT_GRAY || '#F5F5F5',
      borderRadius: 12,
      paddingVertical: 16,
      paddingHorizontal: 12,
      marginBottom: 8,
    },
    firstRankItem: {
      backgroundColor: '#E3F2FF',
      borderWidth: 1,
      borderColor: '#007AFF20',
    },
    currentUserItem: {
      backgroundColor: '#E3F2FF',
      borderWidth: 1.5,
      borderColor: '#007AFF',
    },
    
    // Rank Section
    rankSection: {
      width: 32,
    },
    rankNumber: {
      fontSize: 18,
      fontWeight: '600',
      color: Colors.V2_Text || '#000000',
    },
    topRank: {
      fontSize: 20,
      fontWeight: '700',
      color: '#007AFF',
    },
    
    // Name Section
    nameSection: {
      flex: 1,
      marginRight: 16,
    },
    userName: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.V2_Text || '#000000',
    },
    
    // Steps Section
    stepsSection: {
      alignItems: 'flex-end',
    },
    stepsText: {
      fontSize: 15,
      fontWeight: '600',
      color: Colors.V2_Text || '#000000',
    },
    
    // Current User Highlight
    currentUserText: {
      color: '#007AFF',
      fontWeight: '700',
    },
    
    // View More Button
    viewMoreButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 8,
    },
    viewMoreText: {
      fontSize: 15,
      fontWeight: '600',
      color: '#007AFF',
      marginRight: 4,
    },
    
    // Winners Content
    winnersContainer: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 16,
    },
    winnersSubtitle: {
      fontSize: 14,
      fontWeight: '400',
      color: '#666C89',
      textAlign: 'center',
      lineHeight: 20,
      marginBottom: 20,
    },
    winnersListContainer: {
      gap: 12,
    },
    winnerCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#E8EFFA',
      borderRadius: 12,
      paddingVertical: 16,
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: '#D0E0F7',
    },
    winnerLeftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    trophyIcon: {
      fontSize: 40,
      marginRight: 12,
    },
    winnerNameSection: {
      flex: 1,
    },
    winnerName: {
      fontSize: 16,
      fontWeight: '600',
      color: Colors.V2_Text || '#000000',
      marginBottom: 6,
    },
    weekBadge: {
      backgroundColor: '#FFFFFF',
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#4A7BED',
      alignSelf: 'flex-start',
    },
    weekBadgeText: {
      fontSize: 12,
      fontWeight: '600',
      color: '#4A7BED',
    },
    winnerSteps: {
      fontSize: 18,
      fontWeight: '700',
      color: '#4A7BED',
      marginLeft: 8,
    },
    
    // Empty State
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
      paddingHorizontal: 32,
    },
    emptyText: {
      fontSize: 16,
      fontWeight: '500',
      color: Colors.GRAY_TEXT || '#666666',
      textAlign: 'center',
    },
  });
};

export default createStyles;
