import firebase from 'react-native-firebase';

//Reserved events
const reserved = [
  'app_clear_data',
  'app_uninstall',
  'app_update',
  'error',
  'first_open',
  'first_visit',
  'first_open_time',
  'first_visit_time',
  'in_app_purchase',
  'notification_dismiss',
  'notification_foreground',
  'notification_open',
  'notification_receive',
  'os_update',
  'session_start',
  'screen_view',
  'user_engagement',
  'ad_impression',
  'ad_click',
  'ad_query',
  'ad_exposure',
  'adunit_exposure',
  'ad_activeiew',
];
/**
 * Analytics Manager class to log events
 */
export default class AnalyticsManager {
  /**
   * Set user id
   * @param {*} userID
   */
  static setUserId(userID) {
    if (userID) {
      firebase.analytics().setUserId(userID);
    }
  }

  /**
   * Set user propery
   * @param {*} name
   * @param {*} value
   */
  static setUserProperty(name, value) {
    if (name && value) {
      firebase.analytics().setUserProperty(name, value);
    }
  }

  static setUserProperties(fieldMapping) {
    if (fieldMapping) {
      firebase.analytics().setUserProperties(fieldMapping);
    }
  }

  /**
   * Log an event
   * @param {*} eventName
   * @param {*} parameters
   */
  static logEvent(eventName, parameters) {
    if (eventName) {
      // To trigger an event per page using the same library
      firebase.analytics().logEvent(eventName, parameters);
    }
  }

  /**
   * Track screen view
   * @param {*} screen
   */
  static trackScreenView(screen) {
    if (screen) {
      // This though would go through as a screen_view event and you would not be able to build a funnel:

      firebase.analytics().setCurrentScreen(screen, screen);
    }
  }

  /**
   * Set analytics collection enabled
   * @param {*} isEnabled
   */
  static setAnalyticsCollectionEnabled(isEnabled) {
    firebase.analytics().setAnalyticsCollectionEnabled(isEnabled);
  }
}
