import {useState, useEffect, useCallback, useRef} from 'react';
import {useIsFocused} from '@react-navigation/native';
import StorageUtils from '../../../../utilities/StorageUtils';
import StorageKeys from '../../../../utilities/keys/StorageKeys';

export const useGenericData = (config) => {
  const {
    type, // 'policies', 'queries', 'payments', or 'recentSearch'
    apiCall,
    dataProcessor,
    cacheKey,
    maxCacheAgeInMinutes = 5,
    actionParams, // Optional parameters to pass to API call
  } = config;

  const isFocused = useIsFocused();

  const [isLoader, setIsLoader] = useState(false);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [isFetched, setIsFetched] = useState(false);

  // For policies specific state
  const [activePolicies, setActivePolicies] = useState([]);
  const [inactivePolicies, setInactivePolicies] = useState([]);

  // Ref to prevent multiple simultaneous fetches
  const isFetchingRef = useRef(false);

  const processData = useCallback((rawData) => {
    // For advisor type, rawData is an object with callHistory/chatHistory, not an array
    if (type === 'advisor') {
      // Let the processor handle the object structure
      return dataProcessor(rawData);
    }

    // For other types, check if it's an array
    if (!rawData || (Array.isArray(rawData) && rawData.length === 0)) {
      return [];
    }

    if (type === 'policies') {
      return dataProcessor(rawData, setActivePolicies, setInactivePolicies);
    } else if (type === 'payments') {
      return dataProcessor(rawData);
    } else {
      return dataProcessor(rawData);
    }
  }, [type, dataProcessor, setActivePolicies, setInactivePolicies]);

  const getDataHandler = useCallback(async (fromCache = true) => {
    // Prevent multiple simultaneous fetches
    if (isFetchingRef.current) {
      return;
    }

    isFetchingRef.current = true;
    setIsError(false);

    try {
      // Try to get cached data from storage (show immediately)
      const cachedData = StorageUtils.getDataFromStorage(cacheKey);

      // Show cached data immediately if available (for instant display)
      if (cachedData?.length && fromCache) {
        setData(cachedData);
        setRefreshing(false);
      }

      // Only show loader if no cache to display
      setIsLoader(!cachedData?.length || !fromCache);

      // Fetch fresh data from API
      const res = actionParams ? await apiCall(actionParams) : await apiCall();

      // Extract data based on response structure
      let rawData;
      if (type === 'payments') {
        rawData = res?.data || res;
      } else if (type === 'queries') {
        rawData = res?.tickets || res;
      } else if (type === 'advisor') {
        // For advisor, use the response directly (it has callHistory/chatHistory structure)
        rawData = res;
      } else if (type === 'raiseQuery') {
        // For raiseQuery, use the response directly (array of policies)
        rawData = res;
      } else {
        rawData = res;
      }

      const processedData = processData(rawData);
      setData(processedData);
      setIsFetched(true);
      setIsError(false);
      setRefreshing(false);

      // Save to cache
      StorageUtils.saveDataToStorage(cacheKey, processedData, maxCacheAgeInMinutes);
    } catch (err) {
      // If we have cached data, keep showing it even on error
      const cachedData = StorageUtils.getDataFromStorage(cacheKey);
      if (!cachedData?.length) {
        setData([]);
      }
      setIsError(false);
    } finally {
      setIsLoader(false);
      setRefreshing(false);
      isFetchingRef.current = false;
    }
  }, [
    type,
    apiCall,
    processData,
    cacheKey,
    maxCacheAgeInMinutes,
    actionParams,
  ]);

  const refreshHandler = useCallback(({isHardRefreshTriggered = false} = {}) => {
    if (isHardRefreshTriggered) {
      setRefreshing(true);
    }
    // Pass fromCache = false when hard refresh is triggered to force fresh data fetch
    const fromCache = isHardRefreshTriggered ? false : true;
    getDataHandler(fromCache);
  }, [getDataHandler]);

  // Initial load and authentication check
  useEffect(() => {
    if (isFocused && !isFetchingRef.current) {
      if (!isFetched) {
        getDataHandler(true); // Pass true to show cache immediately while fetching
      }
    }
  }, [isFocused, isFetched, getDataHandler]);

  // Never show error state - always show empty state instead
  const finalIsError = false;

  // Create a globalState-like object for backward compatibility
  const globalState = {
    isFetched,
  };

  return {
    isLoader,
    isError: finalIsError,
    data,
    filteredData,
    activePolicies,
    inactivePolicies,
    refreshing,
    refreshHandler,
    globalState,
    setFilteredData,
  };
};
