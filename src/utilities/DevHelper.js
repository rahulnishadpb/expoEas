import { Platform } from 'react-native';

/**
 * Development helper utilities for debugging style issues
 */
export const DevHelper = {
  /**
   * Force a style update by adding a timestamp
   * Use this when styles are not updating properly
   */
  forceStyleUpdate: (baseStyle) => {
    if (__DEV__) {
      return {
        ...baseStyle,
        _devTimestamp: Date.now(), // This forces React Native to see it as a new style
      };
    }
    return baseStyle;
  },

  /**
   * Log style changes for debugging
   */
  logStyleChange: (styleName, newStyle) => {
    if (__DEV__) {
      console.log(`[Style Update] ${styleName}:`, newStyle);
    }
  },

  /**
   * Check if running in development mode
   */
  isDevelopment: () => __DEV__,

  /**
   * Get platform-specific style adjustments
   */
  getPlatformStyle: (iosStyle, androidStyle) => {
    return Platform.select({
      ios: iosStyle,
      android: androidStyle,
    });
  },

  /**
   * Clear all caches (use this when styles are stuck)
   */
  clearCaches: () => {
    if (__DEV__) {
      // Force garbage collection if available
      if (global.gc) {
        global.gc();
      }

      // Clear require cache for style files
      Object.keys(require.cache).forEach(key => {
        if (key.includes('style') || key.includes('Style')) {
          delete require.cache[key];
        }
      });
    }
  },
};

export default DevHelper;
