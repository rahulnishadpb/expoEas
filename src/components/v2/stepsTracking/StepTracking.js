import React, { useMemo, useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  RefreshControl,
  Alert,
  Platform,
  Share,
} from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import createStyles from './style';
import StepsHeader from './header/StepsHeader';
import ReferFriend from './referFriend/ReferFriend';
import HowToEarnCoins from './howToEarnCoins/HowToEarnCoins';
import TodaysActivity from './todaysActivity/TodaysActivity';
import WeeksTarget from './weeksTarget/WeeksTarget';
import Leaderboard from './leaderboard/Leaderboard';
import InsuranceBookingCard from './insuranceCard/InsuranceBookingCard';

import RouteKeys from '../../../utilities/keys/RouteKeys';
import { getCampaignDetails, syncStepsToCampaign, getLeaderboard, getWinner } from './api/StepsApiCalls';
import iOSPermissions from './permission/iOSPermissions';
import AndroidPermissions from './permission/androidPermission.android';
import StepsTrackingService from './services/StepsTrackingService';

const StepTracking = ({ route }) => {

  const campaignSlug = route?.params?.campaignSlug;
  const campaignId = route?.params?.campaignId;

  const navigation = useNavigation();
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);

  const [healthData, setHealthData] = useState([]);
  const [todaysSteps, setTodaysSteps] = useState(0);
  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [dataStartDate, setDataStartDate] = useState(null);
  const [showPermissionPopup, setShowPermissionPopup] = useState(false);
  const [campaignData, setCampaignData] = useState(null);
  const [campaignStartDate, setCampaignStartDate] = useState(null);
  const [campaignEndDate, setCampaignEndDate] = useState(null);
  const [coinsData, setCoinsData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLeaderboardLoading, setIsLeaderboardLoading] = useState(true);
  const [winnerData, setWinnerData] = useState([]);

  const parseDateOnly = (isoString) => {
    if (!isoString) return null;
    try {
      const [datePart] = isoString.split('T');
      const [year, month, day] = datePart.split('-').map(Number);
      return new Date(year, month - 1, day, 0, 0, 0, 0);
    } catch (error) {
      console.warn('[WARN] Failed to parse date, fallback to native Date:', error);
      const fallback = new Date(isoString);
      fallback.setHours(0, 0, 0, 0);
      return fallback;
    }
  };

  const syncStepsData = async (data) => {
    let stepsData;
    try {
      try {
        stepsData = StepsTrackingService.formatStepsDataForSync(data);
      } catch (formatError) {
        console.error('[ERROR] Failed to format steps data:', formatError);
        return;
      }
      await syncStepsToCampaign(campaignSlug, {
        items: stepsData
      });
      await fetchLeaderboardData(false);
    } catch (error) {
      console.error('[ERROR] Error syncing steps data:', error);
    }
  };

  const fetchHealthData = () => {
    setIsLoading(true);
    if (Platform.OS === 'ios') {
      iOSPermissions.initializeHealthKit(
        fetchStepDataFromHealthKit,
        (error) => {
          console.log('[ERROR] HealthKit initialization failed:', error);
          setIsLoading(false);
        },
        (error) => {
          console.log('[ERROR] Permission denied:', error);
          setShowPermissionPopup(true);
          setIsLoading(false);
        }
      );
    } else if (Platform.OS === 'android') {
      AndroidPermissions.initializeAndroidHealthConnect(
        () => {
          fetchAndroidStepDataFromHealthConnect();
        },
        (error) => {
          console.log('[ERROR] Android Health Connect initialization failed:', error);
          setIsLoading(false);
        },
        (error) => {
          console.log('[ERROR] Android permission denied:', error);
          setShowPermissionPopup(true);
          setIsLoading(false);
        }
      );
    } else {
      console.log('[ERROR] Unsupported platform:', Platform.OS);
      setIsLoading(false);
    }
  };

  const fetchStepDataFromHealthKit = () => {
    const today = new Date();
    const oneMonthAgo = new Date();
    oneMonthAgo.setDate(today.getDate() - 30); // Exactly 30 days ago

    iOSPermissions.fetchStepData(
      oneMonthAgo,
      today,
      (results) => {
        console.log('iOS step data for past month:', results);
        setHealthData(results || []);
        syncStepsData(results);
        if (iOSPermissions.hasPermissionButNoDataSharing(results)) {
          console.log('[INFO] Permission granted but no data sharing enabled');
          setShowPermissionPopup(true);
          setIsLoading(false);
          return;
        }

        const earliestDate = iOSPermissions.getEarliestDataDate(results, oneMonthAgo);
        setDataStartDate(earliestDate);

        try {
          const todaysStepsCount = StepsTrackingService.getTodaysStepsCount(results || []);
          console.log('Today\'s aggregated steps:', todaysStepsCount);
          setTodaysSteps(todaysStepsCount || 0);
        } catch (stepsError) {
          console.error('[ERROR] Failed to calculate today\'s steps:', stepsError);
          setTodaysSteps(0);
        }
        setIsLoading(false);
      },
      (error) => {
        console.log('[ERROR] fetching iOS steps: ', error);
        setIsLoading(false);
      },
      (error) => {
        console.log('[ERROR] Permission denied while fetching iOS steps: ', error);
        setShowPermissionPopup(true);
        setIsLoading(false);
      }
    );
  };

  const fetchAndroidStepDataFromHealthConnect = () => {
    const today = new Date();
    const oneMonthAgo = new Date();
    oneMonthAgo.setDate(today.getDate() - 30);
    AndroidPermissions.fetchAndroidStepData(
      oneMonthAgo,
      today,
      (results) => {
        const stepRecords = results || [];
        setHealthData(stepRecords);
        if (AndroidPermissions.hasAndroidPermissionButNoDataSharing(stepRecords)) {
          console.log('[INFO] Android permission granted but no data sharing enabled');
          setShowPermissionPopup(true);
          setIsLoading(false);
          return;
        }

        const earliestDate = AndroidPermissions.getAndroidEarliestDataDate(stepRecords, oneMonthAgo);
        setDataStartDate(earliestDate);
        
        try {
          const todaysStepsCount = StepsTrackingService.getTodaysStepsCount(stepRecords);
          console.log('Today\'s Android aggregated steps:', todaysStepsCount);
          setTodaysSteps(todaysStepsCount || 0);
        } catch (stepsError) {
          console.error('[ERROR] Failed to calculate today\'s steps:', stepsError);
          setTodaysSteps(0);
        }
        setIsLoading(false);
      },
      (error) => {
        console.log('[ERROR] fetching Android steps: ', error);
        setIsLoading(false);
      },
      (error) => {
        console.log('[ERROR] Permission denied while fetching Android steps: ', error);
        setShowPermissionPopup(true);
        setIsLoading(false);
      }
    );
  };

  const fetchCampaignDetails = async () => {
    try {
      const response = await getCampaignDetails(campaignSlug);
      if (response && response.success && response.data) {
        setCampaignData(response.data.campaign);

        const startAt = response?.data?.campaign?.startAt;
        const endAt = response?.data?.campaign?.endAt;
        if (startAt) {
          const campaignStart = parseDateOnly(startAt);
          setCampaignStartDate(campaignStart);
          setDataStartDate(prev => {
            if (!prev) return campaignStart;
            // Ensure we do not allow navigation before campaign start
            return campaignStart > prev ? campaignStart : prev;
          });
        }
        if (endAt) {
          const campaignEnd = parseDateOnly(endAt);
          if (campaignEnd) {
            campaignEnd.setHours(23, 59, 59, 999);
          }
          setCampaignEndDate(campaignEnd);
        }
      }
    } catch (error) {
      console.error('[ERROR] Error fetching campaign details:', error);
    }
  };

  async function fetchLeaderboardData(showLoader = true) {
    try {
      if (!campaignId) {
        console.log('[DEBUG] Campaign ID not available, skipping leaderboard fetch');
        setIsLeaderboardLoading(false);
        return;
      }

      showLoader && setIsLeaderboardLoading(true);
      const response = await getLeaderboard(campaignId);

      if (response && response.ok && response.topUsers) {
        setLeaderboardData(response.topUsers);
        setCurrentUser(response.currentUser);
      }
    } catch (error) {
      console.error('[ERROR] Failed to fetch leaderboard:', error);
    } finally {
      showLoader && setIsLeaderboardLoading(false);
    }
  };

  const fetchWinnersData = async () => {
    try {
      setIsLeaderboardLoading(true);
      const response = await getWinner(campaignId);
      setWinnerData(response?.data?.winners);
    } catch (error) {
      console.error('[ERROR] Failed to fetch leaderboard:', error);
    } finally {
      setIsLeaderboardLoading(false);
    }
  };

  const init = async () => {
      setTimeout(() => {
        fetchHealthData();
      }, 1000)
      await Promise.all([
        fetchCampaignDetails(),
        fetchLeaderboardData(),
        fetchWinnersData()
      ]);
  }

  useEffect(() => {
    init();
  }, []);

  const isPreviousWeekDisabled = () => {
    return StepsTrackingService.isPreviousWeekDisabled(campaignStartDate || dataStartDate, currentWeekOffset, campaignStartDate);
  };

  const isNextWeekDisabled = () => {
    return StepsTrackingService.isNextWeekDisabled(currentWeekOffset, campaignEndDate, campaignStartDate);
  };

  const handlePreviousWeek = () => {
    if (!isPreviousWeekDisabled()) {
      setCurrentWeekOffset(prev => prev - 1);
    }
  };

  const handleNextWeek = () => {
    if (!isNextWeekDisabled()) {
      setCurrentWeekOffset(prev => prev + 1);
    }
  };

  const onRefresh = async () => {
    console.log('onRefresh');
    setRefreshing(true);
    try {
      init();
    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleReferPress = async () => {
    console.log('handleReferPress');
    try {
      const referralLink = coinsData?.user?.userReferralLink;
      if (!referralLink) {
        Alert.alert('Error', 'Referral link not available');
        return;
      }

      const shareMessage = `Join me on PolicyBazaar UAE and earn coins by walking! Use my referral link: `;

      const result = await Share.share({
        message: shareMessage,
        url: referralLink,
        title: 'Join PolicyBazaar UAE'
      });

      if (result.action === Share.sharedAction) {
        console.log('Referral link shared successfully');
      }
    } catch (error) {
      console.error('Error sharing referral link:', error);
      Alert.alert('Error', 'Failed to share referral link');
    }
  };

  const currentWeekData = StepsTrackingService.processWeeklyData(healthData, currentWeekOffset, campaignStartDate, campaignEndDate);
  const currentWeekStart = StepsTrackingService.getStartOfWeek(new Date(), currentWeekOffset, campaignStartDate);
  const currentWeekEnd = StepsTrackingService.getEndOfWeek(new Date(), currentWeekOffset, campaignStartDate);
  const currentDateRange = StepsTrackingService.formatDateRange(currentWeekStart, currentWeekEnd);
  const currentStreak = StepsTrackingService.calculateStreak(currentWeekData);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      >
        {/* Header */}
        <StepsHeader
          currentUser={currentUser}
        />

        {/* Leaderboard */}
        <Leaderboard
          leaderboardData={leaderboardData}
          currentUser={currentUser}
          isLoading={isLeaderboardLoading}
          winnersData={winnerData}
        />

        {/* Today's Activity */}
        <TodaysActivity
          currentSteps={todaysSteps}
          // isLoading={isLoading}
          topUser={leaderboardData.length > 0 && leaderboardData[0] }
          currentUser={currentUser}
        />

        {/* Insurance Booking Card */}
        <InsuranceBookingCard onPress={() => navigation.navigate(RouteKeys.PB_TABS)} />

        <WeeksTarget
          weekData={currentWeekData}
          dateRange={currentDateRange}
          streakDays={currentStreak}
          onPreviousWeek={handlePreviousWeek}
          onNextWeek={handleNextWeek}
          // isLoading={isLoading}
          isPreviousDisabled={isPreviousWeekDisabled()}
          isNextDisabled={isNextWeekDisabled()}
        />


        {/* Refer a Friend */}
        <ReferFriend
          onReferPress={handleReferPress}
          rewardCoins={campaignData?.rules?.referral?.coinPerReferral || 150}
          title="Refer a Friend!"
          buttonText="Refer Now"
        />

        {/* How to Earn Coins */}
        <HowToEarnCoins/>
      </ScrollView>
    </View>
  );
};

export default StepTracking;
