import {
  Dimensions,
  Linking,
  Platform,
  Alert,
  Keyboard,
  ToastAndroid,
} from 'react-native';
const dimension = Dimensions.get('window');
const height = dimension.height;
const width = dimension.width;

export default class ReactApp {
  static getDimension() {
    return dimension;
  }
  /**
   * Get height of the screen
   */
  static getHeight() {
    return height;
  }

  /**
   * Get width of the screen
   */
  static getWidth() {
    return width;
  }

  /**
   * Check if it is isIphoneX
   */
  static isIphoneX() {
    return (
      // This has to be iOS
      ReactApp.isIOS() &&
      // Check either, iPhone X or XR
      (ReactApp.isIPhoneXSize(dimension) || ReactApp.isIPhoneXrSize(dimension))
    );
  }

  static isIPhoneXSize(dim) {
    return dim.height == 812 || dim.width == 812;
  }

  static isIPhoneXrSize(dim) {
    return dim.height == 896 || dim.width == 896;
  }

  /**
   * Dismiss keyboard
   */
  static dismissKeyboard() {
    Keyboard.dismiss();
  }

  static isIOS() {
    return Platform.OS === 'ios';
  }

  /**
   * Open whatsapp with text and number
   * @param {*} text
   * @param {*} number
   */
  static openWhatsApp(
    text = 'Hi, I need to consult an expert to select the plan/ option best suited for my requirement.',
    number = '971561454543',
  ) {
    const whatsppUrl = `whatsapp://send?text=${text}&phone=${number}`;
    const webWhatsAppUrl = `https://api.whatsapp.com/send?phone=${number}&text=${text}`;

    Linking.canOpenURL(whatsppUrl)
      .then(supported => {
        if (!supported) {
          Linking.openURL(webWhatsAppUrl);
        } else {
          return Linking.openURL(whatsppUrl);
        }
      })
      .catch(() => Linking.openURL(webWhatsAppUrl));
  }

  /**
   * Open url
   * @param {*} url
   */
  static openUrl(url) {
    if (url) {
      Linking.openURL(url);
    }
  }

  /**
   * Call number
   * @param {*} phone
   */
  static callNumber(phone = '042472904') {
    let phoneNumber = phone;
    if (Platform.OS !== 'android') {
      phoneNumber = `telprompt:${phone}`;
    } else {
      phoneNumber = `tel:${phone}`;
    }
    Linking.canOpenURL(phoneNumber)
      .then(supported => {
        if (supported) {
          Linking.openURL(phoneNumber);
        }
      })
      .catch(err => console.log(err));
  }

  /**
   * Show alert
   * @param {*} param0
   * @param {*} callback
   */
  static showAlert(
    {
      title,
      message = '',
      okMessage,
      negativeMessage,
      cancelableStyle,
      cancelable,
    },
    callback,
  ) {
    const alertButtons = [];
    if (cancelable) {
      alertButtons.push({
        text: negativeMessage || 'Cancel',
        onPress: () => {
          if (callback) {
            callback(false);
          }
        },
        style: 'cancel' || cancelableStyle,
      });
    }
    alertButtons.push({
      text: okMessage,
      onPress: () => {
        if (callback) {
          callback(true);
        }
      },
    });
    Alert.alert(title, message, alertButtons, {
      cancelable: cancelable || false,
    });
  }

  /**
   * Notify message
   * @param {*} msg
   */
  static notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.SHORT);
    } else {
      Alert.alert(
        '',
        msg,
        [{text: 'OK', onPress: () => console.log('OK Pressed')}],
        {cancelable: true},
      );
    }
  }

  /**
   * Call number
   * @param {*} phone
   */
  static callNumber(phone = '042472904') {
    let phoneNumber = phone;
    if (Platform.OS !== 'android') {
      phoneNumber = `telprompt:${phone}`;
    } else {
      phoneNumber = `tel:${phone}`;
    }
    Linking.openURL(phoneNumber)
      .then(supported => {
        console.warn(supported);
      })
      .catch(err => console.warn(err));
  }
}
