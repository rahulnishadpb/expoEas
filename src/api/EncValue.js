import forge from 'node-forge';
import config from './Configs';

let cachedPublicKey = null;

/**
 * Import the public key from config
 * Assumes the public key is in PEM format
 */
function importPublicKey() {
  // Get the PEM formatted public key and normalize line breaks
  const pemKey = config.PUBLIC_KEY.replace(/\\n/g, '\n');

  // Parse the PEM public key using node-forge
  return forge.pki.publicKeyFromPem(pemKey);
}

/**
 * Get the public key, caching it for future use
 */
function getPublicKey() {
  // Check if the public key is already cached, if so, return it
  if (cachedPublicKey) return cachedPublicKey;

  // If not cached, import the public key and cache it
  cachedPublicKey = importPublicKey();

  // Return the cached public key
  return cachedPublicKey;
}

/**
 * Encrypt a message using the public key
 * @param message - The message to encrypt
 */
export function encryptMessage(message) {
  try {
    // Get the public key
    const publicKey = getPublicKey();

    // Encrypt the message using RSA-OAEP with SHA-256
    const encrypted = publicKey.encrypt(message, 'RSA-OAEP', {
      md: forge.md.sha256.create(),
      mgf1: {
        md: forge.md.sha256.create(),
      },
    });

    // Convert the encrypted message to a base64 string and return it
    return forge.util.encode64(encrypted);
  } catch (error) {
    console.error('Encryption error:', error);
    throw error;
  }
}