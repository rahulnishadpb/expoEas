import {Platform} from 'react-native';
import firebase from 'react-native-firebase';
import getColors from '../../utilities/Color';
import StorageKeys from '../../utilities/keys/StorageKeys';
import StorageUtils from '../../utilities/StorageUtils';

const Colors = getColors();
export default class NotificationManager {
  /**
   * Check permission
   */
  static async hasPermission(callback) {
    const enabled = await firebase.messaging().hasPermission();
    if (enabled) {
      // user has permissions
      if (callback) {
        callback(true);
      }
    } else {
      firebase
        .messaging()
        .requestPermission()
        .then(() => {
          // User has authorised
          if (callback) {
            callback(true);
          }
        })
        .catch(error => {
          // User has rejected permissions
          if (callback) {
            callback(false);
          }
        });
    }
  }

  /**
   * Get fcm token
   */
  static async getToken(callback) {
    let fcmStoredToken = StorageUtils.getDataFromStorage(StorageKeys.FCM_TOKEN);
    let fcmToken = null;
    try {
      fcmToken = await firebase.messaging().getToken();
    } catch (error) {}
    let token = null;
    if (fcmToken && fcmStoredToken != fcmToken) {
      token = fcmToken;
      StorageUtils.saveDataToStorage(StorageKeys.FCM_TOKEN, fcmToken);
    }
    if (callback) {
      callback(token);
    }
  }

  static onTokenRefresh(callback) {
    firebase.messaging().onTokenRefresh(token => {
      StorageUtils.saveDataToStorage(StorageKeys.FCM_TOKEN, token);
      if (callback) {
        callback(token);
      }
    });
  }

  static onMessage() {
    firebase.messaging().onMessage(message => {});
  }

  /**
   * Listen for Notifications
   * Triggered when App is in foreground
   * No visible notification is shown to the user, it is up to you to display notifications manually
   */
  static onNotification(callback) {
    return firebase.notifications().onNotification(notification => {
      // Process your notification as required
      NotificationManager.buildingNotification(notification);
      if (callback) {
        callback(notification);
      }
    });
  }

  /**
   * Listen for Notifications
   * iOS Only
   * Triggered when App is in background
   * Triggered if content_available set to true
   */
  static onNotificationDisplayed(callback) {
    return firebase.notifications().onNotificationDisplayed(notification => {
      // Process your notification as required
      // ANDROID: Remote notifications do not contain the channel ID. You will have to specify this manually if you'd like to re-display the notification.
      if (callback) {
        callback(notification);
      }
    });
  }

  /**
   * Triggered if the notification is tapped
   * Triggered when App is in background
   * Listen for a Notification being opened
   */
  static onNotificationOpened(callback) {
    return firebase.notifications().onNotificationOpened(notificationOpen => {
      // Process your notification as required
      // Get the action triggered by the notification being opened
      //  const action = notificationOpen.action;
      // Get information about the notification that was opened
      //  const notification = notificationOpen.notification;
      if (callback) {
        callback(notificationOpen);
      }
    });
  }

  /**
   * Triggered if the notification is tapped and opens the app
   * Triggered when App is in closed
   */
  static getInitialNotification(callback) {
    firebase
      .notifications()
      .getInitialNotification()
      .then(notificationOpen => {
        if (notificationOpen) {
          // App was opened by a notification
          if (callback) {
            callback(notificationOpen);
          }
        }
      });
  }

  /**
   * Building a notification & displaying it
   * When your app is in the foreground, you can choose to present a notification to the user.
   */
  static buildingNotification(notificationObj) {
    const notification = new firebase.notifications.Notification();
    if (notificationObj.notificationId) {
      notification.setNotificationId(notificationObj.notificationId);
    }
    if (notificationObj.title) {
      notification.setTitle(notificationObj.title);
    }
    if (notificationObj.subtitle) {
      notification.setSubtitle(notificationObj.subtitle);
    }
    if (notificationObj.body) {
      notification.setBody(notificationObj.body);
    }
    if (notificationObj.data) {
      notification.setData(notificationObj.data);
    }
    if (Platform.OS === 'android') {
      notification.android
        .setChannelId('PolicyBazaarAE_channel_id')
        .android.setSmallIcon('ic_launcher_round')
        .android.setAutoCancel(true)
        .android.setColor(Colors.BLUE_HEADER) // you can set a color here
        .android.setPriority(firebase.notifications.Android.Priority.High);
      if (notificationObj.data && notificationObj.data.largeIcon) {
        notification.android.setLargeIcon(notificationObj.data.largeIcon);
      }
      if (notificationObj.data && notificationObj.data.bigPicture) {
        notification.android.setBigPicture(notificationObj.data.bigPicture);
      }
    }
    // Display the notification
    firebase.notifications().displayNotification(notification);
    // firebase
    //   .notifications()
    //   .removeDeliveredNotification(notification.notificationId);
  }

  /**
   * Creating a Notification Channel
   * To allow React Native Firebase to work seamlessly across all versions of Android,
   *  you will need to create a channel before you can display a notification.
   * This block of code can be re-run multiple times, so it is safe to do it each time your application starts.
   */
  static createNotificationChannel() {
    // Build a channel
    if (Platform.OS === 'android') {
      const channel = new firebase.notifications.Android.Channel(
        'PolicyBazaarAE_channel_id',
        'Policy Bazaar Channel',
        firebase.notifications.Android.Importance.Max,
      ).setDescription('Policy Bazaar AE channel');

      // Create the channel
      firebase.notifications().android.createChannel(channel);
    }
  }
}
