import {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  fetchEnquiries,
  fetchQuotes,
  fetchQuotesPageAddons,
  fetchSortData,
} from '../../../../../Actions';
import {getAllCopayments, getAllCoverageType} from '../api/copayApiCall';
import {
  getAllFeatures,
  getAllPlanOffers,
  getAllPlanQuotesOffers,
} from '../api/quoteApiCall';
import {Enquiries_Url} from '../../../../utilities/Url';

export const useQuotesData = (route, isFocused) => {
  const dispatch = useDispatch();

  // Redux state
  const globalStateEnquiries = useSelector(
    state => state.APIWrapperReducer?.enquiries,
  );
  const globalStateQuotes = useSelector(
    state => state.APIWrapperReducer?.quotes,
  );
  const globalStateQuotesPageAddons = useSelector(
    state => state.APIWrapperReducer?.quotesPageAddons,
  );
  const globalStateFilter = useSelector(
    state => state.APIWrapperReducer?.filter,
  );
  const globalStateSort = useSelector(state => state.APIWrapperReducer?.sort);
  const globalStateRetry = useSelector(state => state.APIWrapperReducer?.retry);
  const globalStateIsLoading = useSelector(
    state => state.APIWrapperReducer?.isLoading,
  );
  const globalStateEnquiriesIsLoading = useSelector(
    state => state.APIWrapperReducer?.isEnquiriesLoading,
  );
  const globalStateQuotesIsLoading = useSelector(
    state => state.APIWrapperReducer?.isQuotesLoading,
  );
  const globalStateQuotesIsError = useSelector(
    state => state.APIWrapperReducer?.isQuotesError,
  );

  // Local state
  const [quotes, setQuotes] = useState(null);
  const [healthQuote, setHealthQuote] = useState(null);
  const [healthMemberData, setHealthMemberData] = useState([]);
  const [showhealthQuote, setShowhealthQuote] = useState({});
  const [isFinalLoaderVisible, setIsFinalLoaderVisible] = useState(false);

  // Route parameters
  const routeParams = useMemo(
    () => ({
      enquiryId: route?.params?.enquiryId,
      url: route?.params?.url,
      countryProductId: route?.params?.countryProductId,
    }),
    [route?.params],
  );

  const {enquiryId, url: refUrl, countryProductId} = routeParams;

  // Debug logging (can be removed in production)
  console.log('useQuotesData - Route params:', routeParams);
  console.log('useQuotesData - Should refresh:', shouldRefresh);

  // Memoized values
  const parentEnquiries = useMemo(() => {
    return globalStateEnquiries?.enquiries?.find(
      singleEnquiry => singleEnquiry?.enquiryType === 'PARENT_ENQUIRY',
    );
  }, [globalStateEnquiries]);

  const shouldRefresh = useMemo(() => {
    return isFocused && enquiryId && countryProductId && refUrl;
  }, [isFocused, enquiryId, countryProductId, refUrl]);

  // Data fetching functions
  const refreshHandler = useCallback(
    async (options = {}) => {
      if (!enquiryId || !refUrl || !countryProductId) return;

      try {

          const response = await getEnquiries({
            para: {enquiryIds: [enquiryId]},
            refUrl,
            countryProductId
          })
      
        const newEnquiries = globalStateEnquiries?.enquiries?.find(
          singleEnquiries => singleEnquiries.enquiryType === 'PARENT_ENQUIRY',
        );

        if (newEnquiries?.quotesUrl || globalStateEnquiries?.enquiries) {
          const quoteParams = {
            enquiryId,
            refUrl,
            countryProductId,
          };

          dispatch(
            fetchQuotes({
              quoteParams,
              countryProductId,
              refUrl,
              apiUrl: newEnquiries?.quotesUrl,
            }),
          );
        } else {
          console.warn(
            'Cannot fetch quotes: missing quotesUrl or enquiries data',
          );
        }
      } catch (error) {
        console.error('Error in refreshHandler:', error);
      }
    },
    [enquiryId, refUrl, countryProductId, globalStateEnquiries, dispatch],
  );

  const getAllPlanQuotesOffersHandler = useCallback(async () => {
    if (!refUrl) return;

    try {
      const response = await getAllPlanQuotesOffers(refUrl);
      return response;
    } catch (error) {
      console.error('Error fetching plan quotes offers:', error);
    }
  }, [refUrl]);

  // Effects
  useEffect(() => {
    if (shouldRefresh) {
      refreshHandler();
    }
  }, [shouldRefresh, refreshHandler]);

  useEffect(() => {
    if (globalStateEnquiries && !globalStateQuotes && shouldRefresh) {
      const parentEnquiry = globalStateEnquiries?.enquiries?.find(
        singleEnquiry => singleEnquiry?.enquiryType === 'PARENT_ENQUIRY',
      );

      if (parentEnquiry?.quotesUrl) {
        console.log(
          'Fetching quotes after enquiries loaded:',
          parentEnquiry.quotesUrl,
        );
        refreshHandler({isOnlyQuotesNeedtoRefresh: true});
      }
    }
  }, [globalStateEnquiries, globalStateQuotes, shouldRefresh, refreshHandler]);

  useEffect(() => {
    if (globalStateQuotes) {
      setQuotes(globalStateQuotes);
    }
  }, [globalStateQuotes]);

  // Health-specific data fetching
  useEffect(() => {
    if (countryProductId === 3 && globalStateQuotes) {
      const fetchHealthData = async () => {
        try {
          const response = await getAllPlanQuotesOffersHandler();
          if (response?.data) {
            setHealthQuote(response.data);
            setHealthMemberData(response.data?.membersData || []);
          }
        } catch (error) {
          console.error('Error fetching health data:', error);
        }
      };

      fetchHealthData();
    }
  }, [countryProductId, globalStateQuotes, getAllPlanQuotesOffersHandler]);

  return {
    // State
    quotes,
    healthQuote,
    healthMemberData,
    showhealthQuote,
    setShowhealthQuote,
    isFinalLoaderVisible,
    setIsFinalLoaderVisible,

    // Redux state
    globalStateEnquiries,
    globalStateQuotes,
    globalStateQuotesPageAddons,
    globalStateFilter,
    globalStateSort,
    globalStateRetry,
    globalStateIsLoading,
    globalStateEnquiriesIsLoading,
    globalStateQuotesIsLoading,
    globalStateQuotesIsError,

    // Computed values
    parentEnquiries,
    shouldRefresh,

    // Functions
    refreshHandler,
    getAllPlanQuotesOffersHandler,
  };
};
