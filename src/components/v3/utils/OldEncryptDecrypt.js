// import CryptoJS from 'crypto-js';
// // import {isString} from 'lodash';
// import { isString } from './jsUtils';

// class OldEncryptDecrypt {
//   /**
//    * Constructor
//    * @param {*} key ENCRYPTION_KEY + enquiryId
//    */
//   constructor(key) {
//     // generate keyhash
//     const hashDigest = CryptoJS.SHA256(key);
//     this.keyHash = CryptoJS.enc.Base64.stringify(hashDigest).substr(0, 32);
//   }

//   /**
//    * Encrypt data
//    * @param {*} data
//    */
//   encryptData(data) {
//     if (!isString(data)) {
//       data = JSON.stringify(data);
//     }
//     return CryptoJS.AES.encrypt(data, this.keyHash, {
//       mode: CryptoJS.mode.CBC,
//     }).toString();
//   }

//   /**
//    * Decrypt data
//    * @param {*} encryptedValue
//    */
//   decryptData(encryptedValue) {
//     return CryptoJS.AES.decrypt(encryptedValue, this.keyHash).toString(
//       CryptoJS.enc.Utf8,
//     );
//   }
// }
// export default OldEncryptDecrypt;
