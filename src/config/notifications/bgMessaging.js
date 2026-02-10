import {Platform} from 'react-native';
import firebase from 'react-native-firebase';

export default async message => {
  // handle your message
  const notification = new firebase.notifications.Notification();

  notification
    .setNotificationId(message.messageId)
    .setTitle(message.data.title)
    .setBody(message.data.body);

  if (Platform.OS === 'android') {
    notification.android.setChannelId('PolicyBazaarAE_channel_id');
    notification.android.setPriority(
      firebase.notifications.Android.Priority.High,
    );
    notification.android.setAutoCancel(true);
    if (message.data.largeIcon) {
      notification.android.setLargeIcon(message.data.largeIcon);
    }
    if (message.data.bigPicture) {
      notification.android.setBigPicture(message.data.bigPicture);
    }
  }
  firebase.notifications().displayNotification(notification);
  return Promise.resolve();
};
