/**
 * @file deviceUtils.js
 * @description This file contains utility functions to detect the device type.
 * @note Only import this file on the server side.
 */
import MobileDetect from 'mobile-detect';

const isMobile = () => {
    if (typeof window == 'object') {
        if (window.innerWidth < 801) {
            return true;
        } else if (window.innerWidth > 1279) {
            return false;
        }
        let mobileDetectInstance = new MobileDetect(window.navigator.userAgent);
        return mobileDetectInstance.mobile() !== null;
    }
    else {
        return false;
    }

}

// const isSafari = () => {
//     if (typeof window == 'object') {
//         let mobileDetectInstance = new MobileDetect(window.navigator.userAgent);
//         return mobileDetectInstance.userAgent() == 'Safari';
//     }
//     else {
//         return false;
//     }
// }

const isIos = () => {
    if (typeof window == 'object') {
        let mobileDetectInstance = new MobileDetect(window.navigator.userAgent);
        return mobileDetectInstance.is('iPhone');
    }
    else {
        return false;
    }
}

const getDeviceType = () => {
    let deviceType = null;
    if (isMobile()) {
        deviceType = 2;
        if (isIos()) {
            deviceType = 4
        }
        if (isAndroid()) {
            deviceType = 3
        }
    }
    else {
        deviceType = 1;
    }
    return deviceType;
}

const isAndroid = () => {
    if (typeof window == 'object') {
        let mobileDetectInstance = new MobileDetect(window.navigator.userAgent);
        return mobileDetectInstance.os() == 'AndroidOS';
    }
    else {
        return false;
    }
}

module.exports = {
    isMobile,
    // isSafari,
    // isIos,
    getDeviceType,
}