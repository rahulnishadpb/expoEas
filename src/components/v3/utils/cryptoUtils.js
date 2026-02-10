import CryptoJS from 'crypto-js';
// import SHA256 from 'crypto-js/sha256'
// import Base64 from 'crypto-js/enc-base64';
// import Utf8 from 'crypto-js/enc-utf8';
// import Hex from 'crypto-js/enc-hex';
// import AES from 'crypto-js/aes'; 

// const CryptoJS = () => null

/**
* Decrypt aes encrypted value
* @param {*} encrpytedValue
* @param {*} key
*/
const decrypt = (encrpytedValue, key) => {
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

    const json = CryptoJS.AES.decrypt({
        ciphertext: CryptoJS.enc.Hex.parse(encrpytedValue)
    }, keyHash, options);

    return JSON.parse(json.toString(CryptoJS.enc.Utf8));
}

/**
* Decrption
* @param {*} message
* @param {*} key
*/
const decryptAES = (encrpytedValue, key, data) => {
    let decryptedValue = '';

    if (encrpytedValue) {
        decryptedValue = decrypt(encrpytedValue, key);
    }

    return decryptedValue;
}

const generateSHA256 = async (input) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}


module.exports = {
    decryptAES,
    generateSHA256
}