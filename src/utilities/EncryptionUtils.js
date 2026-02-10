import CryptoJS from 'crypto-js';
import Base64 from 'base-64';
import utf8 from 'utf8';

/**
 * Utility class for encryption and decryption.
 */
export default class EncryptionUtils {
  static decryptAES(encrpytedValue, key) {
    let decryptedValue = '';
    if (encrpytedValue) {
      decryptedValue = EncryptionUtils.decrypt(encrpytedValue, key);
    }
    return decryptedValue;
  }

  static decrypt(encrpytedValue, key) {
    let keyHash = CryptoJS.SHA256(key);
    keyHash = CryptoJS.enc.Base64.stringify(keyHash).substr(0, 32);
    keyHash = CryptoJS.enc.Utf8.parse(keyHash);

    let iv = CryptoJS.SHA256(key);
    iv = CryptoJS.enc.Base64.stringify(iv).substr(0, 16);
    iv = CryptoJS.enc.Utf8.parse(iv);

    const options = {
      mode: CryptoJS.mode.CBC,
      iv: iv,
    };
    const json = CryptoJS.AES.decrypt(
      {
        ciphertext: CryptoJS.enc.Hex.parse(encrpytedValue),
      },
      keyHash,
      options,
    );
    return JSON.parse(json.toString(CryptoJS.enc.Utf8));
  }
}