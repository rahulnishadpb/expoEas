// Purpose: This file is used to cache the response payload from the API call.
export const cache = new Map();

export const SearchingForUrlInCache = key => {
  try {
    const cachedData = cache.get(key);

    if (cachedData) {
      return cachedData;
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error trying to find stuff in the cache:', error);
    return null;
  }
};

export const putTheResponsePayloadIntoTheCache = ( key, data ) => {
  try {
    cache.set(key, data);
  } catch (error) {
    console.error('Error putting the response payload into the cache:', error);
  }
};

export const clearCache = () => {
  try {
    cache.clear();
    console.log('Cache cleared successfully.');
  } catch (error) {
    console.error('Error clearing the cache:', error);
  }
};

export const getApiDataFromCache = key => {
  try {
    const cachedData = cache.get(key);

    if (cachedData) {
      return cachedData;
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error trying to find stuff in the cache:', error);
    return null;
  }
};
