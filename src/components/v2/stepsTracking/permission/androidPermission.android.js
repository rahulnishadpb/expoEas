import {
  initialize,
  requestPermission,
  readRecords,
} from 'react-native-health-connect';

class AndroidPermissions {
  static androidPermissions = [
    { accessType: 'read', recordType: 'Steps' },
  ];

  static async initializeAndroidHealthConnect(onSuccess, onError, onPermissionDenied) {
    try {
      const isInitialized = await initialize();
      console.log('[DEBUG] Health Connect initialized:', isInitialized);
      
      if (!isInitialized) {
        const error = new Error('Health Connect initialization failed');
        onError?.(error);
        return;
      }
      
      const grantedPermissions = await requestPermission(this.androidPermissions);
      console.log('[DEBUG] Granted permissions:', grantedPermissions);
      
      const hasAllPermissions = this.androidPermissions.every(permission => 
        grantedPermissions.some(granted => 
          granted.accessType === permission.accessType && 
          granted.recordType === permission.recordType
        )
      );
      
      if (!hasAllPermissions) {
        console.log('[ERROR] Not all permissions granted. Required:', this.androidPermissions, 'Granted:', grantedPermissions);
        const error = new Error('Required permissions not granted');
        onPermissionDenied?.(error);
        return;
      }
      
      console.log('[SUCCESS] All Health Connect permissions granted');
      onSuccess?.();
    } catch (error) {
      console.log('[ERROR] Android Health Connect initialization failed:', error);
      if (error.message && (
        error.message.includes('denied') || 
        error.message.includes('not authorized') ||
        error.message.includes('permission')
      )) {
        onPermissionDenied?.(error);
      } else {
        onError?.(error);
      }
    }
  }

  static async fetchAndroidStepData(startDate, endDate, onSuccess, onError, onPermissionDenied) {
    console.log('fetchAndroidStepData', startDate?.toISOString(), endDate?.toISOString(), onSuccess, onError, onPermissionDenied);
    try {
      if (!startDate || !endDate) {
        const error = new Error('Invalid date parameters provided');
        onError?.(error);
        return;
      }
      const result = await readRecords('Steps', {
        timeRangeFilter: {
          operator: 'between',
          startTime: startDate.toISOString(),
          endTime: endDate.toISOString(),
        },
      });
      let stepRecords = [];
      if (result && typeof result === 'object') {
        if (result.records && Array.isArray(result.records)) {
          stepRecords = result.records;
        } else if (Array.isArray(result)) {
          stepRecords = result;
        } else {
          console.log('[WARNING] Unexpected result structure from Android Health Connect:', result);
          stepRecords = [];
        }
      } else if (Array.isArray(result)) {
        stepRecords = result;
      } else {
        console.log('[WARNING] Invalid result type from Android Health Connect:', typeof result);
        stepRecords = [];
      }
      onSuccess?.(stepRecords);
    } catch (error) {
      if (error?.message && (
        error.message.includes('denied') || 
        error.message.includes('not authorized') ||
        error.message.includes('permission')
      )) {
        onPermissionDenied?.(error);
      } else {
        onError?.(error);
      }
    }
  }

  static hasAndroidPermissionButNoDataSharing(results) {
    if (!results || !Array.isArray(results)) {
      return false;
    }
    const hasAnySteps = results.some(item => {
      return item && typeof item === 'object' && (item.count || 0) > 0;
    });
    const hasResults = results.length > 0;
    return hasResults && !hasAnySteps;
  }

  static getAndroidEarliestDataDate(results, fallbackDate) {
    if (!results || !Array.isArray(results) || results.length === 0) {
      return fallbackDate || new Date();
    }
    const validStartTimes = results
      .filter(item => item && typeof item === 'object' && item.startTime)
      .map(item => {
        try {
          const date = new Date(item.startTime);
          return isNaN(date.getTime()) ? null : date.getTime();
        } catch (error) {
          console.log('[WARNING] Invalid startTime in Android health data:', item.startTime, error);
          return null;
        }
      })
      .filter(time => time !== null);
    if (validStartTimes.length === 0) {
      return fallbackDate || new Date();
    }
    return new Date(Math.min(...validStartTimes));
  }

  static aggregateAndroidDailySteps(data) {
    if (!data || !Array.isArray(data)) {
      console.log('[WARNING] Invalid data provided to aggregateAndroidDailySteps:', data);
      return [];
    }
    const dailySteps = {};
    data.forEach(item => {
      if (!item || typeof item !== 'object') {
        console.log('[WARNING] Invalid item in Android health data:', item);
        return;
      }
      if (!item.startTime) {
        console.log('[WARNING] Missing startTime in Android health data item:', item);
        return;
      }
      try {
        const date = new Date(item.startTime);
        if (isNaN(date.getTime())) {
          console.log('[WARNING] Invalid startTime in Android health data:', item.startTime);
          return;
        }
        const dateKey = date.toDateString();
        if (!dailySteps[dateKey]) {
          dailySteps[dateKey] = {
            date: dateKey,
            totalSteps: 0,
            dateObj: new Date(date.getFullYear(), date.getMonth(), date.getDate())
          };
        }
        const stepCount = typeof item.count === 'number' ? item.count : 0;
        dailySteps[dateKey].totalSteps += Math.round(stepCount);
      } catch (error) {
        console.log('[WARNING] Error processing Android health data item:', item, error);
      }
    });
    return Object.values(dailySteps);
  }

  static getAndroidTodaysSteps(dailyData) {
    if (!dailyData || !Array.isArray(dailyData)) {
      console.log('[WARNING] Invalid dailyData provided to getAndroidTodaysSteps:', dailyData);
      return 0;
    }
    const today = new Date();
    const todayData = dailyData.find(item => {
      if (!item || typeof item !== 'object' || !item.dateObj) {
        return false;
      }
      try {
        return item.dateObj.toDateString() === today.toDateString();
      } catch (error) {
        console.log('[WARNING] Error comparing dates in getAndroidTodaysSteps:', item.dateObj, error);
        return false;
      }
    });
    if (!todayData || typeof todayData.totalSteps !== 'number') {
      return 0;
    }
    return todayData.totalSteps;
  }

  static formatAndroidStepsDataForAPI(data) {
    if (!data) {
      data = [];
    }
    const dailyAggregatedData = this.aggregateAndroidDailySteps(data);
    const today = new Date();
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dayData = dailyAggregatedData.find(item => {
        if (!item || typeof item !== 'object' || !item.dateObj) {
          return false;
        }
        try {
          return item.dateObj.toDateString() === date.toDateString();
        } catch (error) {
          console.log('[WARNING] Error comparing dates in formatAndroidStepsDataForAPI:', item.dateObj, error);
          return false;
        }
      });
      const steps = (dayData && typeof dayData.totalSteps === 'number') ? dayData.totalSteps : 0;
      try {
        const formattedDate = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}-${date.getFullYear()}`;
        last7Days.push({
          date: formattedDate,
          steps: steps
        });
      } catch (error) {
        console.log('[WARNING] Error formatting date in formatAndroidStepsDataForAPI:', date, error);
        last7Days.push({
          date: '01-01-1970', // Fallback date
          steps: 0
        });
      }
    }
    return last7Days;
  }
}

export default AndroidPermissions;
