import CryptoJS from 'crypto-js';
import AES from 'crypto-js/aes';
import {Buffer} from 'buffer';

/**
 * Base class for encrypt decrypt functionality
 */
class EncryptDecrypt {
  /**
   * Constructor
   */
  constructor() {}

  /**
   * Encrypt data
   * @param {*} data ENCRYPTION_KEY + enquiryId
   */
  static encryptData(data, enquiryId, deviceUuid) {
    // Convert `${deviceUuid}${enquiryId}` to Base64 for the key
    // Using Buffer here as `btoa()` is not available in React Native by default.
    let key = Buffer.from(`${deviceUuid}${enquiryId}`).toString('base64');

    // Convert `${enquiryId}` to Base64 for the initialization vector (IV)
    // This ensures compatibility across all environments in React Native.
    let iv = Buffer.from(`${enquiryId}`).toString('base64');

    const encryption = AES.encrypt(
      data.toString(),
      CryptoJS.enc.Utf8.parse(key),
      {
        iv: CryptoJS.enc.Utf8.parse(iv),
        padding: CryptoJS.pad.Pkcs7,
        mode: CryptoJS.mode.CBC,
      },
    );
    return encryption.ciphertext.toString(CryptoJS.enc.Hex);
  }
}
export default EncryptDecrypt;
