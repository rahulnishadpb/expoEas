import React, {useCallback, useEffect, useState, useRef} from 'react';
import {useIsFocused} from '@react-navigation/native';
import {My_Account_Base_Url} from '../../../../utilities/Url';
import {getAllClaims} from '../api/claimsApiCall';
import {transformClaimsData} from '../utils/claimUtils';
import ClaimCard from '../components/ClaimCard';
import NoDataFound from '../../noDataFound/NoDataFound';
import Strings from '../../../../utilities/Strings';
import { useGenericNavigation } from '../../shared/hooks/useGenericNavigation';

// Fetch claims data from API
const fetchClaimsData = async () => {
  try {
    const refererURL = My_Account_Base_Url;
    return await getAllClaims(refererURL);
  } catch (error) {
    return [];
  }
};

// Custom hook for claims data
const useClaimsData = () => {
  const isFocused = useIsFocused();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const isLoadingRef = useRef(false);

  const loadData = useCallback(async () => {
    if (isLoadingRef.current) {
      return;
    }

    isLoadingRef.current = true;
    setIsLoading(true);
    try {
      const response = await fetchClaimsData();
      const formattedData = transformClaimsData(response);
      setData(formattedData);
    } catch (error) {
      setData([]);
    } finally {
      setIsLoading(false);
      isLoadingRef.current = false;
    }
  }, []);

  // Fetch data on focus
  useEffect(() => {
    if (isFocused) {
      loadData();
    }
  }, [isFocused, loadData]);

  const refreshHandler = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, [loadData]);

  return {
    isLoader: isLoading,
    refreshing,
    refreshHandler,
    globalState: {isFetched: data.length > 0},
    data,
  };
};

// Custom filter hook for claims (no filtering needed)
const useClaimsFilters = (data) => {
  return {
    filteredData: data,
    selectedTab: null,
    getBadgeCount: useCallback(() => data?.length || 0, [data]),
    tabHandler: () => {},
    availableTabs: [],
  };
};

// Main configuration hook
export const useClaimsConfiguration = () => {
  const dataHook = useClaimsData();
  const filterHook = useClaimsFilters(dataHook.data);

  // Navigation hook (not used for claims, but required by GenericPage)
  const navigationHook = useGenericNavigation('claims');

  // Render item function
  const renderItem = useCallback(({item}) => (
    <ClaimCard item={item} onPress={(data) => navigationHook.onViewHandler(data)}/>
  ), []);

  // Key extractor - ensures unique keys by combining ID with index
  const keyExtractor = useCallback((item, index) => {
    // Use id if it exists and is not empty, combine with index to ensure uniqueness
    if (item?.id && String(item.id).trim() !== '') {
      return `${String(item.id)}-${index}`;
    }
    // Use pbMatrixLeadId if it exists and is not empty, combine with index
    if (item?.pbMatrixLeadId && String(item.pbMatrixLeadId).trim() !== '') {
      return `${String(item.pbMatrixLeadId)}-${index}`;
    }
    // Fallback to index-based key to ensure uniqueness
    return `claim-${index}`;
  }, []);

  // Empty component
  const EmptyComponent = useCallback(() => <NoDataFound text={Strings.NO_CLAIMS} />, []);

  return {
    dataHook,
    filterHook,
    navigationHook,
    renderItem,
    keyExtractor,
    EmptyComponent,
    tabs: null,
  };
};

