// Android stub for iOS HealthKit permissions
// This file exists to prevent bundler errors on Android builds
// The actual Android health tracking is handled by AndroidPermissions

class iOSPermissions {
  static permissions = {
    permissions: {
      read: []
    },
  };

  static initializeHealthKit(onSuccess, onError, onPermissionDenied) {
    // No-op for Android
    console.log('[iOSPermissions] initializeHealthKit called on Android (no-op)');
    onSuccess?.();
  }

  static fetchStepData(startDate, endDate, onSuccess, onError, onPermissionDenied) {
    // No-op for Android
    console.log('[iOSPermissions] fetchStepData called on Android (no-op)');
    onSuccess?.([]);
  }

  static hasPermissionButNoDataSharing(results) {
    return false;
  }

  static getEarliestDataDate(results, fallbackDate) {
    return fallbackDate || new Date();
  }

  static aggregateDailySteps(data) {
    return [];
  }

  static getTodaysSteps(dailyData) {
    return 0;
  }

  static formatStepsDataForAPI(data) {
    return [];
  }
}

export default iOSPermissions;
