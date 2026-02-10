import storage, {secureStorage} from "./MmkvStorage";
export default class ExpireStorage {
  static getItem(key) {
    try {
      let data = storage.getString(key);
      if (!data) return null;

      data = JSON.parse(data);

      if (data?.expireAt && new Date(data.expireAt) < new Date()) {
        storage.remove(key);
        return null;
      }
      return data || null;
    } catch (e) {
      console.error("ExpireStorage getItem error:", e);
      return null;
    }
  }

  static setItem(key, value, expireInMinutes = 525600) {
    try {
      let data = { value };

      if (expireInMinutes) {
        const expireAt = this.getExpireDate(expireInMinutes);
        data.expireAt = expireAt;
      } else {
        const existing = this.getItem(key);
        if (existing?.expireAt) {
          data.expireAt = existing.expireAt;
        } else {
          return;
        }
      }

      storage.set(key, JSON.stringify(data));
    } catch (e) {
      console.error("ExpireStorage setItem error:", e);
    }
  }

  static removeItem(key) {
    storage.remove(key);
  }

  static removeAllItems() {
    storage.clearAll();
  }

  static removeAllItemsExcluding(excludingKeys = []) {
    const allKeys = storage.getAllKeys();
    allKeys.forEach(key => {
      if (!excludingKeys.includes(key)) {
        storage.remove(key);
      }
    });
  }

  static removeOnlyListItemsFromStorage(keys = []) {
    keys.forEach(key => storage.remove(key));
  }

  static getAllItems() {
    let object = {};
    const keys = storage.getAllKeys();

    keys.forEach(key => {
      try {
        const value = storage.getString(key);
        if (value) {
          object[key] = JSON.parse(value);
        }
      } catch (e) {
        console.error("ExpireStorage getAllItems parse error:", e);
      }
    });

    return object;
  }

  static getExpireDate(expireInMinutes) {
    const now = new Date();
    const expireTime = new Date(now);
    expireTime.setMinutes(now.getMinutes() + expireInMinutes);
    return expireTime;
  }
}

export class SecureExpireStorage {
  static getItem(key) {
    try {
      let data = secureStorage.getString(key);
      if (!data) return null;

      data = JSON.parse(data);

      if (data?.expireAt && new Date(data.expireAt) < new Date()) {
        secureStorage.remove(key);
        return null;
      }
      return data || null;
    } catch (e) {
      console.error("SecureExpireStorage getItem error:", e);
      return null;
    }
  }

  static setItem(key, value, expireInMinutes = 525600) {
    try {
      let data = { value };

      if (expireInMinutes) {
        const expireAt = this.getExpireDate(expireInMinutes);
        data.expireAt = expireAt;
      } else {
        const existing = this.getItem(key);
        if (existing?.expireAt) {
          data.expireAt = existing.expireAt;
        } else {
          return;
        }
      }

      secureStorage.set(key, JSON.stringify(data));
    } catch (e) {
      console.error("SecureExpireStorage setItem error:", e);
    }
  }

  static removeItem(key) {
    secureStorage.remove(key);
  }

  static removeAllItems() {
    secureStorage.clearAll();
  }

  static removeAllItemsExcluding(excludingKeys = []) {
    const allKeys = secureStorage.getAllKeys();
    allKeys.forEach(key => {
      if (!excludingKeys.includes(key)) {
        secureStorage.remove(key);
      }
    });
  }

  static removeOnlyListItemsFromStorage(keys = []) {
    keys.forEach(key => secureStorage.remove(key));
  }

  static getAllItems() {
    let object = {};
    const keys = secureStorage.getAllKeys();

    keys.forEach(key => {
      try {
        const value = secureStorage.getString(key);
        if (value) {
          object[key] = JSON.parse(value);
        }
      } catch (e) {
        console.error("SecureExpireStorage getAllItems parse error:", e);
      }
    });

    return object;
  }

  static getExpireDate(expireInMinutes) {
    const now = new Date();
    const expireTime = new Date(now);
    expireTime.setMinutes(now.getMinutes() + expireInMinutes);
    return expireTime;
  }
}
