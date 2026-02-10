import DeviceInfo from 'react-native-device-info';

export default class AppDeviceInfo {
  /**
   * Get version
   */
  static getVersion() {
    return DeviceInfo.getVersion();
  }

  /**
   * Get build number
   */
  static getBuildNumber() {
    return DeviceInfo.getBuildNumber();
  }

  static getBrand() {
    return DeviceInfo.getBrand();
  }
  static getUserAgent() {
    return DeviceInfo.getUserAgent();
  }
}
