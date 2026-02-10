import {useState, useEffect, useCallback} from 'react';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {useNetInfo} from '@react-native-community/netinfo';
import StorageUtils from '../../../../utilities/StorageUtils';

export const useGenericDetailData = (config) => {
  const {
    apiCall,
    cacheKey,
    cacheUrl,
    maxCacheAgeInMinutes,
    dataProcessor,
  } = config;

  const isFocused = useIsFocused();
  const navigator = useNavigation();
  const netInfo = useNetInfo();

  // State management
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoader, setIsLoader] = useState(false);
  const [detailData, setDetailData] = useState(null);
  const [isOfflineDataAvailable, setIsOfflineDataAvailable] = useState(false);

  // Get detail handler
  const getDetailHandler = useCallback(async () => {
    try {
      // Try to get cached data first
      const cachedData = cacheUrl
        ? StorageUtils.getDataFromStorage(cacheUrl)
        : StorageUtils.getDataFromStorage(cacheKey);

      if (cachedData) {
        const processedData = dataProcessor ? dataProcessor(cachedData) : cachedData;
        setDetailData(processedData);
        setIsOfflineDataAvailable(true);
        setIsLoader(false);
        setIsError(false);
      } else {
        setIsLoader(true);
        setIsError(false);
      }

      // Background fetch for fresh data
      const fetchAndUpdate = async () => {
        try {
          if (netInfo.isConnected && netInfo.isInternetReachable) {
            const apiResponse = await apiCall();
            
            // Debug: Log API response structure
            console.log(' Query Details API Response:', JSON.stringify(apiResponse, null, 2));
            console.log(' Query Details API Response (parsed):', apiResponse);

            // Process data if processor provided
            const processedData = dataProcessor ? dataProcessor(apiResponse) : apiResponse;

            // Cache the data
            if (cacheUrl) {
              StorageUtils.saveDataToStorage(
                cacheUrl,
                apiResponse,
                maxCacheAgeInMinutes,
              );
            } else if (cacheKey) {
              StorageUtils.saveDataToStorage(
                cacheKey,
                apiResponse,
                maxCacheAgeInMinutes,
              );
            }

            setDetailData(processedData);
            setIsOfflineDataAvailable(true);
            setIsLoader(false);
            setIsError(false);
          }
        } catch (error) {
          console.log('Background update failed:', error.message);
          if (!cachedData) {
            setIsError(true);
            setErrorMsg(error?.message || 'Something went wrong');
            setIsLoader(false);
          }
        }
      };

      fetchAndUpdate();

      // Handle offline scenario
      if (
        !cachedData &&
        (!netInfo.isConnected || !netInfo.isInternetReachable)
      ) {
        setIsOfflineDataAvailable(false);
        setIsLoader(false);
      }
    } catch (error) {
      setIsError(true);
      setIsLoader(false);
      setErrorMsg(error?.message || 'Something went wrong');
    }
  }, [apiCall, cacheKey, cacheUrl, maxCacheAgeInMinutes, netInfo, dataProcessor]);

  // Fetch on focus
  useEffect(() => {
    if (isFocused) {
      getDetailHandler();
    }
  }, [isFocused, getDetailHandler]);

  return {
    // State
    isError,
    errorMsg,
    isLoader,
    detailData,
    isOfflineDataAvailable,
    // Actions
    getDetailHandler,
    navigator,
    // Network info
    netInfo,
  };
};

