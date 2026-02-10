import React, {useCallback} from 'react';
import {useGenericDetailData} from '../../shared/hooks/useGenericDetailData';
import {getQueryDetails} from '../api/queryDetailsApiCall';

export const useQueryDetailsConfiguration = (routeParams) => {
  const refObjectId = routeParams?.refObjectId;
  const ticketDetailsId = routeParams?.ticketDetailsId;

  // API call wrapper
  const apiCall = useCallback(async () => {
    return await getQueryDetails({
      refObjectId,
      ticketDetailsId,
    });
  }, [refObjectId, ticketDetailsId]);

  // Data hook configuration
  const dataConfig = {
    apiCall,
    cacheKey: `queryDetails_${refObjectId}_${ticketDetailsId}`,
    cacheUrl: null,
    maxCacheAgeInMinutes: 5,
    dataProcessor: null, // No processing needed, use raw data
  };

  const dataHook = useGenericDetailData(dataConfig);

  return {
    dataHook,
    navigator: dataHook.navigator,
    refObjectId,
    ticketDetailsId,
  };
};

