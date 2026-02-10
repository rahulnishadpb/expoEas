import ReactApp from './deviceInfo/ReactApp';
import AppDeviceInfo from './deviceInfo/AppDeviceInfo';

export default class AppUtils {
  /**
   * Check if it is isIphoneX.
   */
  static isIphoneX() {
    return ReactApp.isIphoneX();
  }

  /**
   * Get height of the screen.
   */
  static getHeight() {
    return ReactApp.getHeight();
  }

  /**
   * Get width of the screen.
   */
  static getWidth() {
    return ReactApp.getWidth();
  }

  /**
   * Open WhatsApp with text and number.
   * @param {*} text
   * @param {*} number
   */
  static openWhatsApp(
    text = 'Hi, I need to consult an expert to select the plan/ option best suited for my requirement.',
    number = '971561454543',
  ) {
    ReactApp.openWhatsApp(text, number);
  }

  /**
   * Call number.
   * @param {*} phone
   */
  static callNumber(phone = '042472904') {
    ReactApp.callNumber(phone);
  }

  /**
   * Show alert.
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
    ReactApp.showAlert(
      {
        title,
        message,
        okMessage,
        negativeMessage,
        cancelableStyle,
        cancelable,
      },
      callback,
    );
  }

  /**
   * Show force update dialog.
   * @param {*} appUpdate
   */
  static showforceupdateDialog(appUpdate = {}) {
    if (!appUpdate.isUpdateAvailable) {
      return;
    }
    if (
      AppUtils.compareVersions(
        AppDeviceInfo.getVersion(),
        appUpdate.newAppVersion,
      ) > -1
    ) {
      // your current version is either greater or equal
      return;
    }
    AppUtils.showAlert(
      {
        title: appUpdate.title,
        message: appUpdate.message,
        okMessage: 'UPDATE',
        negativeMessage: 'Cancel',
        cancelableStyle: null,
        cancelable: appUpdate.isForceUpdate ? false : true,
      },
      callback => {
        if (callback) {
          let url = '';
          if (ReactApp.isIOS()) {
            url = 'https://apps.apple.com/us/app/id1498734317';
          } else {
            url =
              'https://play.google.com/store/apps/details?id=ae.policybazaar&hl=en';
          }
          if (url) {
            ReactApp.openUrl(url);
          }
        }
      },
    );
  }

  /**
   * Dismiss keyboard.
   */
  static dismissKeyboard() {
    ReactApp.dismissKeyboard();
  }

  /**
   * Open url.
   * @param {*} url
   */
  static openUrl(url) {
    ReactApp.openUrl(url);
  }

  /**
   * Compare two versions.
   * @param {*} v1
   * @param {*} v2
   */
  static compareVersions(v1, v2) {
    const v1Parts = v1.split('.').map(Number);
    const v2Parts = v2.split('.').map(Number);

    for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
      const part1 = v1Parts[i] || 0; // Default to 0 if undefined
      const part2 = v2Parts[i] || 0;
      if (part1 > part2) return 1; // V1 is ahead of V2
      if (part1 < part2) return -1; // V2 is ahead of V1
    }
    return 0; // They are equal
  }

  /**
   * Get width in percentage.
   */
  static getWidthInPercentage(itemWidth) {
    if (!itemWidth) {
      return 0;
    }
    const widthInPerc = (itemWidth * 100) / AppUtils.getWidth();
    return `${widthInPerc}%`;
  }

  /**
   * Get actual width minus margin.
   */
  static getActualWidthMinusMargin(itemWidthInPerc, margin) {
    if (
      !itemWidthInPerc ||
      (itemWidthInPerc && !itemWidthInPerc.includes('%'))
    ) {
      return '100%';
    }
    let actualWidthInValue = 0;
    if (itemWidthInPerc.includes('%')) {
      actualWidthInValue = itemWidthInPerc.split('%')[0];
      if (actualWidthInValue) {
        actualWidthInValue = (AppUtils.getWidth() * actualWidthInValue) / 100;
      }
      actualWidthInValue = actualWidthInValue - 2 * margin;
      actualWidthInValue = AppUtils.getWidthInPercentage(actualWidthInValue);
    }
    return actualWidthInValue;
  }

  static updateFilters(filterSortMasterId, filters, updateFunc) {
    let updatedGlobalFilter = [...filters];
    let filterExists = false;
    updatedGlobalFilter = updatedGlobalFilter.map(data => {
      if (data.filterSortMasterId === filterSortMasterId) {
        filterExists = true;
        return updateFunc(data);
      }
      return data;
    });
    if (!filterExists) {
      updatedGlobalFilter.push(updateFunc({filterSortMasterId}));
    }
    return updatedGlobalFilter;
  }
}