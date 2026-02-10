import {useCallback, useMemo, useState} from 'react';
import {Linking} from 'react-native';
import {useGenericDetailData} from '../../shared/hooks/useGenericDetailData';
import {getPolicyDetails, getSignedUrl} from '../api/policyDetailsApiCall';
import {Policy_Details_Url} from '../../../../utilities/Url';
import moment from 'moment';
import StorageUtils from '../../../../utilities/StorageUtils';

export const usePolicyDetailsConfiguration = (routeParams) => {
  const [isSignedLoader, setIsSignedLoader] = useState(false);
  const pbMatrixLeadId = routeParams?.pbMatrixLeadId;
  const policyEndDate = routeParams?.policyEndDate;
  const policyDetailsUrl = `${Policy_Details_Url}${pbMatrixLeadId}`;

  // Calculate max cache age
  const maxCacheAgeInMinutes = useMemo(() => {
    if (policyEndDate) {
      return Math.abs(moment().diff(moment(policyEndDate), 'minutes'));
    }
    return 60; // Default 60 minutes
  }, [policyEndDate]);

  // API call wrapper
  const apiCall = useCallback(async () => {
    return await getPolicyDetails(policyDetailsUrl);
  }, [policyDetailsUrl]);

  // Data hook configuration
  const dataConfig = {
    apiCall,
    cacheKey: `policyDetails_${pbMatrixLeadId}`,
    cacheUrl: policyDetailsUrl,
    maxCacheAgeInMinutes,
    dataProcessor: null, // No processing needed, use raw data
  };

  const dataHook = useGenericDetailData(dataConfig);

  const getSignedUrlHandler = useCallback(async () => {
    const policyDetailsData = dataHook.detailData;
    if (!policyDetailsData) {
      return;
    }

    const policyCopyUrl =
      policyDetailsData?.policyCopy ||
      policyDetailsData?.policyDetails?.policyCopy ||
      policyDetailsData?.policyDetails?.documentUrl;

    if (!policyCopyUrl) {
      return;
    }
    console.log('policyCopyUrl', policyCopyUrl);
    try {
      setIsSignedLoader(true);
      const cacheKey = `${policyDetailsData.pbMatrixLeadId}`;
      const cachedData = StorageUtils.getDataFromStorage(cacheKey);

      // Check if cached URL is still valid (expires in 300 seconds = 5 minutes)
      let ttlDocUrl = null;
      const now = Date.now();
      const cacheExpiryTime = 300000; // 5 minutes in milliseconds

      if (cachedData?.ttlDocUrl && cachedData?.timestamp) {
        const cacheAge = now - cachedData.timestamp;
        if (cacheAge < cacheExpiryTime) {
          // Cached URL is still valid
          ttlDocUrl = cachedData.ttlDocUrl;
        }
      }

      // Fetch fresh URL if no valid cached URL
      if (!ttlDocUrl) {
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(
            () => reject(new Error('Get signed URL timed out after 30 seconds')),
            30000,
          );
        });

        const res = await Promise.race([
          getSignedUrl({
            url: policyCopyUrl,
            pbMatrixLeadId: policyDetailsData.pbMatrixLeadId,
          }),
          timeoutPromise,
        ]);

        if (!res || !res.ttlDocUrl) {
          throw new Error('Invalid response from server. Please try again.');
        }

        ttlDocUrl = res.ttlDocUrl;
        // Cache the URL with timestamp
        StorageUtils.saveDataToStorage(cacheKey, {
          ttlDocUrl: res.ttlDocUrl,
          timestamp: now,
        });
      }

      // Open the URL directly in browser/PDF viewer
      const canOpen = await Linking.canOpenURL(ttlDocUrl);
      if (canOpen) {
        await Linking.openURL(ttlDocUrl);
      } else {
        throw new Error('Unable to open the policy document. Please try again.');
      }
      setIsSignedLoader(false);
    } catch (err) {
      setIsSignedLoader(false);
      const errorMessage = err?.message?.includes('timeout')
        ? 'Request timed out. Please check your internet connection and try again.'
        : err?.message || 'Something went wrong while opening the policy';
      throw new Error(errorMessage);
    }
  }, [dataHook.detailData]);

  return {
    dataHook,
    getSignedUrlHandler,
    isSignedLoader,
    navigator: dataHook.navigator,
    policyEndDate,
    pbMatrixLeadId,
  };
};

