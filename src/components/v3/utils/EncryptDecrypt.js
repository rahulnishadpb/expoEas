import CryptoJS from 'crypto-js';
import AES from "crypto-js/aes";

/**
 * Base class for encrypt decrypt functionality
 */
class EncryptDecrypt {
    /**
     * Constructor
     */
    constructor() { }

    /**
     * Encrypt data
     * @param {*} data ENCRYPTION_KEY + enquiryId
     */
    static encryptData(data, enquiryId, deviceUuid) {
        let key = window.btoa(`${deviceUuid}${enquiryId}`);
        let iv = window.btoa(`${enquiryId}`);

        const encryption = AES.encrypt(data.toString(), CryptoJS.enc.Utf8.parse(key), {
            iv: CryptoJS.enc.Utf8.parse(iv),
            padding: CryptoJS.pad.Pkcs7,
            mode: CryptoJS.mode.CBC,
        });
        return encryption.ciphertext.toString(CryptoJS.enc.Hex);
    }

    async importPublicKey(pem) {
        const pemContents = atob(pem.replace(/-----[^-]+-----/g, "").replace(/\n/g, ""));

        const binaryDer = new Uint8Array(
            [...pemContents].map(c => c.charCodeAt(0))
        );

        return await crypto.subtle.importKey(
            "spki",
            binaryDer,
            { name: "RSA-OAEP", hash: "SHA-256" },
            true,
            ["encrypt"]
        );
    }


    async encryptOtpFlowData(data) {
        try {
            // Get the public key from the environment variable
            const publicKeyPem = process.env.REACT_APP_DATA_ENCRYPTION_KEY.replace(/\\n/g, '\n');
            const publicKey = await this.importPublicKey(publicKeyPem);
            const encoder = new TextEncoder();
            const encodedMessage = encoder.encode(data);

            // Encrypt the message
            const encryptedMessage = await window.crypto.subtle.encrypt(
                { name: "RSA-OAEP" },
                publicKey,
                encodedMessage
            );

            // Convert the encrypted message to base64
            return this.arrayBufferToBase64(encryptedMessage);

        } catch (error) {
            console.error("Encryption error:", error);
            throw error;
        }
    }

    // Convert ArrayBuffer to Base64
    arrayBufferToBase64(buffer) {
        const binary = String.fromCharCode(...new Uint8Array(buffer));
        return window.btoa(binary);
    }

    // Convert Base64 to ArrayBuffer
    base64ToArrayBuffer(base64) {
        const binaryString = window.atob(base64); // Decode base64
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }
        return bytes.buffer;
    }

}

export default EncryptDecrypt;
