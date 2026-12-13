(function (global) {
  'use strict';

  const SESSION_KEY = 'muse_studio_unlocked_payload_v1';

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  async function decryptWithKey(passphrase, encryptedBundle) {
    if (!global.crypto || !global.crypto.subtle) {
      throw new Error('瀏覽器環境不支援 Web Crypto API，請透過 HTTPS 或 localhost 開啟。');
    }
    const enc = new TextEncoder();
    const salt = b64ToBytes(encryptedBundle.salt);
    const iv = b64ToBytes(encryptedBundle.iv);
    const ciphertext = b64ToBytes(encryptedBundle.data);

    const baseKey = await global.crypto.subtle.importKey(
      'raw',
      enc.encode(passphrase),
      'PBKDF2',
      false,
      ['deriveKey']
    );

    const aesKey = await global.crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: salt,
        iterations: encryptedBundle.iter || 120000,
        hash: 'SHA-256'
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt']
    );

    const plainBuffer = await global.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv },
      aesKey,
      ciphertext
    );

    const jsonStr = new TextDecoder().decode(plainBuffer);
    return JSON.parse(jsonStr);
  }

  function getCachedSession() {
    try {
      const raw = global.sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function setCachedSession(data) {
    try {
      global.sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
    } catch (_) {
      // ignore storage quota error
    }
  }

  function clearCachedSession() {
    try {
      global.sessionStorage.removeItem(SESSION_KEY);
    } catch (_) {
      // ignore
    }
  }

  global.MuseGate = {
    decryptWithKey,
    getCachedSession,
    setCachedSession,
    clearCachedSession
  };
})(window);
