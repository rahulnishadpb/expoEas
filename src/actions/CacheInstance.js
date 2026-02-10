class CacheInstance {
  static memoizedCache = () => {
    let cache = SingletonCacheInstance.getInstance().cache;
    return cache;
  };
  getCache(key) {
    let cache = SingletonCacheInstance.getInstance().cache;
    return cache.get(key)
  }
}



var SingletonCacheInstance = (function() {
  var instance;
  function createInstance() {
    var object = new CacheInstance();
    object.cache = new Map();
    return object;
  }

  return {
    getInstance: function() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();

export default CacheInstance;
