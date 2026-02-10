import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useSelector } from 'react-redux';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import createStyles from './styles';

const Leaderboard = ({ 
  leaderboardData = [], 
  currentUser = null, 
  isLoading = false,
  winnersData = []
}) => {
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);

  const [activeTab, setActiveTab] = useState('leaderboard');
  const [visibleItems, setVisibleItems] = useState([]);
  const [viewMoreFlag, setviewMoreFlag] = useState(false);

  useEffect(() => {
    setVisibleItems(leaderboardData?.slice(0, 5));
    setviewMoreFlag(false); // Reset view more flag when data refreshes
  }, [leaderboardData]);

  const formatSteps = (steps) => {
    const stepsNum = typeof steps === 'string' ? parseInt(steps, 10) : steps;
    return stepsNum?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const renderLeaderboardItem = (item, index) => {
    const isCurrentUser = currentUser && item.userId === currentUser.userId;
    const isTopThree = item.rank <= 3;

    return (
      <View
        key={item.userId.toString()}
        style={[
          styles.leaderboardItem,
          isCurrentUser && styles.currentUserItem,
          isTopThree && item.rank === 1 && styles.firstRankItem,
        ]}
      >
        <View style={styles.rankSection}>
          <Text
            style={[
              styles.rankNumber,
              isCurrentUser && styles.currentUserText,
            ]}
          >
            {item.rank}
          </Text>
        </View>

        <View style={styles.nameSection}>
          <Text
            style={[
              styles.userName,
              isCurrentUser && styles.currentUserText,
            ]}
            numberOfLines={1}
          >
            {item.userName}
          </Text>
        </View>

        <View style={styles.stepsSection}>
          <Text
            style={[
              styles.stepsText,
              isCurrentUser && styles.currentUserText,
            ]}
          >
            {formatSteps(item.totalSteps)} steps
          </Text>
        </View>
      </View>
    );
  };

  const getTrophyIcon = (week) => {
    // Gold, Silver, Bronze trophies for weeks 1, 2, 3
    const trophies = ['🥇', '🥈', '🥉',];
    return trophies[week - 1] || '🏆';
  };

  const renderWinnerCard = (winner, index) => {
    return (
      <View key={index} style={styles.winnerCard}>
        <View style={styles.winnerLeftSection}>
          <Text style={styles.trophyIcon}>{getTrophyIcon(winner.week)}</Text>
          <View style={styles.winnerNameSection}>
            <Text style={styles.winnerName}>{winner.user_name}</Text>
          </View>
        </View>
        <Text style={styles.winnerSteps}>{formatSteps(winner?.totalSteps)} steps</Text>
      </View>
    );
  };

  const renderWinnersContent = () => {
    return (
      <View style={styles.winnersContainer}>
        {winnersData.length == 0 && <Text style={styles.winnersSubtitle}>
          The winner is yet to be announced and will be revealed at the end of the campaign.
        </Text>
  }
        {winnersData.length > 0 && <View style={styles.winnersListContainer}>
          {winnersData.map((winner, index) => renderWinnerCard(winner, index))}
        </View>
  }
      </View>
    );
  };

  const viewMoreClickHandler = () => {
    setviewMoreFlag(true);
    if (leaderboardData.length === 0) return;
    const newVisibleCount = 10;
    const topItems = leaderboardData.slice(0, newVisibleCount);
    
    if (currentUser) {
      const currentUserInTopItems = topItems.some(item => item.userId === currentUser.userId);
      if (!currentUserInTopItems) {        
          return setVisibleItems([...topItems, currentUser]);
      }
    }
    setVisibleItems(topItems);
  };

  const renderEmptyState = () => {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No leaderboard data available</Text>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'leaderboard' && styles.activeTab,
          ]}
          onPress={() => setActiveTab('leaderboard')}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'leaderboard' && styles.activeTabText,
            ]}
          >
           🏆 Leaderboard
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'winners' && styles.activeTab,
          ]}
          onPress={() => setActiveTab('winners')}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'winners' && styles.activeTabText,
            ]}
          >
            🏅 Winners
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {activeTab === 'leaderboard' ? (
        <ScrollView
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled={true}
        >
          {visibleItems.length > 0 ? (
            visibleItems.map((item, index) => renderLeaderboardItem(item, index))
          ) : (
            renderEmptyState()
          )}
        </ScrollView>
      ) : (
        renderWinnersContent()
      )}

      {/* View More Button */}
      {activeTab === 'leaderboard' && !viewMoreFlag && leaderboardData.length > 5 && (
        <TouchableOpacity
          style={styles.viewMoreButton}
          onPress={viewMoreClickHandler}
          activeOpacity={0.7}
        >
          <Text style={styles.viewMoreText}>View more</Text>
          <MaterialIcons name="keyboard-arrow-down" size={20} color="#007AFF" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Leaderboard;
