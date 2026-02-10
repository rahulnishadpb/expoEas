import { Platform } from 'react-native';
import iOSPermissions from '../permission/iOSPermissions';
import AndroidPermissions from '../permission/androidPermission.android';

class StepsTrackingService {
  // If an anchor start date is provided (campaign start), we build weeks from that date
  static getStartOfWeek(date, weekOffset = 0, anchorStartDate = null) {
    const baseDate = anchorStartDate ? new Date(anchorStartDate) : new Date(date);
    if (anchorStartDate) {
      baseDate.setHours(0, 0, 0, 0);
      baseDate.setDate(baseDate.getDate() + (weekOffset * 7));
      return baseDate;
    }

    const day = baseDate.getDay();
    const diff = baseDate.getDate() - day + (weekOffset * 7);
    const startOfWeek = new Date(baseDate.setDate(diff));
    startOfWeek.setHours(0, 0, 0, 0);
    return startOfWeek;
  }

  static getEndOfWeek(date, weekOffset = 0, anchorStartDate = null) {
    const startOfWeek = this.getStartOfWeek(date, weekOffset, anchorStartDate);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);
    return endOfWeek;
  }

  static formatDateRange(startDate, endDate) {
    const options = { month: 'short', day: 'numeric' };
    const start = startDate.toLocaleDateString('en-US', options);
    const end = endDate.toLocaleDateString('en-US', options);
    return `${start} - ${end}`;
  }

  static processWeeklyData(data, weekOffset = 0, anchorStartDate = null, campaignEndDate = null) {
    if (!data) {
      console.log('[WARNING] No data provided to processWeeklyData');
      data = [];
    }
    const today = new Date();
    const startOfWeek = this.getStartOfWeek(today, weekOffset, anchorStartDate);
    let dailyAggregatedData;
    if (Platform.OS === 'ios') {
      dailyAggregatedData = iOSPermissions.aggregateDailySteps(data);
    } else if (Platform.OS === 'android') {
      dailyAggregatedData = AndroidPermissions.aggregateAndroidDailySteps(data);
    } else {
      console.log('[ERROR] Unsupported platform for processing weekly data:', Platform.OS);
      return [];
    }
    if (!dailyAggregatedData || !Array.isArray(dailyAggregatedData)) {
      console.log('[WARNING] Invalid aggregated data in processWeeklyData:', dailyAggregatedData);
      dailyAggregatedData = [];
    }
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyData = [];
    const campaignEnd = campaignEndDate ? new Date(campaignEndDate) : null;
    const campaignStart = anchorStartDate ? new Date(anchorStartDate) : null;
    if (campaignEnd) {
      campaignEnd.setHours(23, 59, 59, 999);
    }
    if (campaignStart) {
      campaignStart.setHours(0, 0, 0, 0);
    }

    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(startOfWeek);
      currentDay.setDate(startOfWeek.getDate() + i);
      
      const isBeforeCampaign = campaignStart && currentDay < campaignStart;
      const isAfterCampaign = campaignEnd && currentDay > campaignEnd;

      const dayData = dailyAggregatedData.find(item => {
        if (!item || typeof item !== 'object' || !item.dateObj) {
          return false;
        }
        try {
          return item.dateObj.toDateString() === currentDay.toDateString();
        } catch (error) {
          console.log('[WARNING] Error comparing dates in processWeeklyData:', item.dateObj, error);
          return false;
        }
      });
      const steps = (!isBeforeCampaign && !isAfterCampaign && dayData && typeof dayData.totalSteps === 'number') ? dayData.totalSteps : 0;
      const targetSteps = 10000; // Daily target
      const progress = Math.min((steps / targetSteps) * 100, 100);
      weeklyData.push({
        day: weekDays[currentDay.getDay()],
        progress: progress,
        target: 100,
        completed: steps,
        goal: targetSteps,
        date: new Date(currentDay)
      });
    }

    return weeklyData;
  }

  static calculateStreak(weeklyData) {
    if (!weeklyData || !Array.isArray(weeklyData)) {
      console.log('[WARNING] Invalid weeklyData provided to calculateStreak:', weeklyData);
      return 0;
    }
    let streak = 0;
    for (let i = weeklyData.length - 1; i >= 0; i--) {
      const dayData = weeklyData[i];
      if (!dayData || typeof dayData !== 'object' || typeof dayData.progress !== 'number') {
        console.log('[WARNING] Invalid day data in calculateStreak:', dayData);
        break;
      }
      if (dayData.progress >= 100) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  }

  static formatStepsDataForSync(healthData) {
    if (!healthData || !Array.isArray(healthData) || healthData.length === 0) {
      console.log('No health data available to format for sync');
      return [];
    }
    let stepsData;
    if (Platform.OS === 'ios') {
      stepsData = iOSPermissions.formatStepsDataForAPI(healthData);
    } else if (Platform.OS === 'android') {
      stepsData = AndroidPermissions.formatAndroidStepsDataForAPI(healthData);
    } else {
      console.log('[ERROR] Unsupported platform for formatting steps data:', Platform.OS);
      return [];
    }
    if (!stepsData || !Array.isArray(stepsData)) {
      console.log('[WARNING] Invalid stepsData generated for sync:', stepsData);
      return [];
    }
    return stepsData;
  }

  static getTodaysStepsCount(healthData) {
    if (!healthData || !Array.isArray(healthData) || healthData.length === 0) {
      return 0;
    }
    let dailyAggregatedData;
    if (Platform.OS === 'ios') {
      dailyAggregatedData = iOSPermissions.aggregateDailySteps(healthData);
      return iOSPermissions.getTodaysSteps(dailyAggregatedData);
    } else if (Platform.OS === 'android') {
      dailyAggregatedData = AndroidPermissions.aggregateAndroidDailySteps(healthData);
      return AndroidPermissions.getAndroidTodaysSteps(dailyAggregatedData);
    } else {
      console.log('[ERROR] Unsupported platform for getting today\'s steps:', Platform.OS);
      return 0;
    }
  }

  static getWeeklyStepsCount(weeklyData) {
    if (!weeklyData || !Array.isArray(weeklyData)) {
      console.log('[WARNING] Invalid weeklyData provided to getWeeklyStepsCount:', weeklyData);
      return 0;
    }
    
    let totalSteps = 0;
    for (const dayData of weeklyData) {
      if (dayData && typeof dayData.completed === 'number') {
        totalSteps += dayData.completed;
      }
    }
    
    return totalSteps;
  }

  static isPreviousWeekDisabled(dataStartDate, currentWeekOffset, anchorStartDate = null) {
    const minDate = anchorStartDate || dataStartDate;
    if (!minDate) return true;
    const currentWeekStart = this.getStartOfWeek(new Date(), currentWeekOffset - 1, anchorStartDate);
    return currentWeekStart < minDate;
  }

  static isNextWeekDisabled(currentWeekOffset, campaignEndDate = null, anchorStartDate = null) {
    if (!campaignEndDate) {
      return currentWeekOffset >= 0;
    }
    const nextWeekStart = this.getStartOfWeek(new Date(), currentWeekOffset + 1, anchorStartDate);
    const endOfCampaignWeek = this.getEndOfWeek(new Date(), currentWeekOffset, anchorStartDate);
    return nextWeekStart > campaignEndDate || endOfCampaignWeek > campaignEndDate;
  }
}

export default StepsTrackingService;
