import {PermissionsAndroid, Platform} from 'react-native';

const requestCameraPermission = async callback => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'PolicybazaarUAE App Camera Permission',
          message:
            'PolicybazaarUAE App needs access to your camera ' +
            'so that you can click pictures.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        if (callback) {
          callback(true);
        }
      } else {
        if (callback) {
          callback(false);
        }
      }
    } catch (err) {
      console.warn(err);
      if (callback) {
        callback(false);
      }
    }
  } else {
    if (callback) {
      callback(true);
    }
  }
};

const requestReadExternalStorage = async callback => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        {
          title: 'PolicybazaarUAE App Read Storage Permission',
          message:
            'PolicybazaarUAE App needs access to your Storage ' +
            'so that you can read files.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        if (callback) {
          callback(true);
        }
      } else {
        if (callback) {
          callback(false);
        }
      }
    } catch (err) {
      console.warn(err);
      if (callback) {
        callback(false);
      }
    }
  } else {
    if (callback) {
      callback(true);
    }
  }
};

const requestWriteExternalStorage = async callback => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'PolicybazaarUAE App Write Storage Permission',
          message:
            'PolicybazaarUAE App needs access to your Storage ' +
            'so that you can write files.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        if (callback) {
          callback(true);
        }
      } else {
        if (callback) {
          callback(false);
        }
      }
    } catch (err) {
      console.warn(err);
      if (callback) {
        callback(false);
      }
    }
  } else {
    if (callback) {
      callback(true);
    }
  }
};
export {
  requestCameraPermission,
  requestReadExternalStorage,
  requestWriteExternalStorage,
};
