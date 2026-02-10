import AppleHealthKit from 'react-native-health';

class iOSPermissions {
  static permissions = {
    permissions: {
      read: [AppleHealthKit.Constants.Permissions.Steps]
    },
  };

  static initializeHealthKit(onSuccess, onError, onPermissionDenied) {
    console.log('initializeHealthKit');
    AppleHealthKit.initHealthKit(this.permissions, (error) => {
      if (error) {
        console.log('[ERROR] Cannot grant permissions!', error);
        if (error.message && (error.message.includes('denied') || error.message.includes('not authorized'))) {
          onPermissionDenied?.(error);
        } else {
          onError?.(error);
        }
        return;
      }
      onSuccess();
    });
  }

  static fetchStepData(startDate, endDate, onSuccess, onError, onPermissionDenied) {    
    const options = {
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    };

    AppleHealthKit.getDailyStepCountSamples(
      options,
      (callbackError, results) => {
        if (callbackError) {
          console.log('[ERROR] fetching steps: ', callbackError);
          
          if (callbackError.message && (
            callbackError.message.includes('denied') || 
            callbackError.message.includes('not authorized') ||
            callbackError.message.includes('permission')
          )) {
            onPermissionDenied?.(callbackError);
          } else {
            onError?.(callbackError);
          }
          return;
        }
        
        // console.log('Step data fetched:', results);
        onSuccess(results || []);
      },
    );
  }

  static hasPermissionButNoDataSharing(results) {
    if (!results || !Array.isArray(results)) {
      return false;
    }
    const hasAnySteps = results.some(item => {
      return item && typeof item === 'object' && (item.value || 0) > 0;
    });
    const hasResults = results.length > 0;
    return hasResults && !hasAnySteps;
  }

  static getEarliestDataDate(results, fallbackDate) {
    if (!results || !Array.isArray(results) || results.length === 0) {
      return fallbackDate || new Date();
    }
    const validStartDates = results
      .filter(item => item && typeof item === 'object' && item.startDate)
      .map(item => {
        try {
          const date = new Date(item.startDate);
          return isNaN(date.getTime()) ? null : date.getTime();
        } catch (error) {
          console.log('[WARNING] Invalid startDate in iOS health data:', item.startDate, error);
          return null;
        }
      })
      .filter(time => time !== null);
    if (validStartDates.length === 0) {
      return fallbackDate || new Date();
    }
    
    return new Date(Math.min(...validStartDates));
  }

  static aggregateDailySteps(data) {
    if (!data || !Array.isArray(data)) {
      console.log('[WARNING] Invalid data provided to aggregateDailySteps:', data);
      return [];
    }
    const dailySteps = {};
    data.forEach(item => {
      if (!item || typeof item !== 'object') {
        console.log('[WARNING] Invalid item in iOS health data:', item);
        return;
      }
      if (!item.startDate) {
        console.log('[WARNING] Missing startDate in iOS health data item:', item);
        return;
      }
      try {
        const date = new Date(item.startDate);
        if (isNaN(date.getTime())) {
          console.log('[WARNING] Invalid startDate in iOS health data:', item.startDate);
          return;
        }
        const dateKey = date.toDateString(); // Use date string as key (e.g., "Tue Sep 10 2025")
        if (!dailySteps[dateKey]) {
          dailySteps[dateKey] = {
            date: dateKey,
            totalSteps: 0,
            dateObj: new Date(date.getFullYear(), date.getMonth(), date.getDate())
          };
        }
        const stepValue = typeof item.value === 'number' ? item.value : 0;
        dailySteps[dateKey].totalSteps += Math.round(stepValue);
      } catch (error) {
        console.log('[WARNING] Error processing iOS health data item:', item, error);
      }
    });
    return Object.values(dailySteps);
  }

  static getTodaysSteps(dailyData) {
    if (!dailyData || !Array.isArray(dailyData)) {
      console.log('[WARNING] Invalid dailyData provided to getTodaysSteps:', dailyData);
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
        console.log('[WARNING] Error comparing dates in getTodaysSteps:', item.dateObj, error);
        return false;
      }
    });
    if (!todayData || typeof todayData.totalSteps !== 'number') {
      return 0;
    }
    return todayData.totalSteps;
  }

  static formatStepsDataForAPI(data) {
    if (!data) {
      console.log('[WARNING] No data provided to formatStepsDataForAPI');
      data = [];
    }
    const dailyAggregatedData = this.aggregateDailySteps(data);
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
          console.log('[WARNING] Error comparing dates in formatStepsDataForAPI:', item.dateObj, error);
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
        console.log('[WARNING] Error formatting date in formatStepsDataForAPI:', date, error);
        last7Days.push({
          date: '01-01-1970', // Fallback date
          steps: 0
        });
      }
    }
    return last7Days;
  }
}

export default iOSPermissions;
