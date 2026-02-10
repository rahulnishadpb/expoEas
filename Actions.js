import {
  enquiriesAPICall,
  getQuotesPageAddons,
  getSortDataAPICall,
  quotesAPICall,
} from './src/api/GenericService';
import {
  isIndianIpCall,
  visitIdCall,
} from './src/components/v2/splashScreen/api/splashScreenApiCall';
import {createAsyncThunk} from '@reduxjs/toolkit';
import StorageKeys from './src/utilities/keys/StorageKeys';
import StorageUtils from './src/utilities/StorageUtils';

export const fetchVisitId = createAsyncThunk(
  'splashScreen/fetchVisitId',
  async () => {
    const response = await visitIdCall();
    return response;
  },
);
export const fetchIsIndianIp = createAsyncThunk(
  'splashScreen/fetchIsIndianIp',
  async (payload = null, {getState}) => {
    const {isIndianIp} = getState().APIWrapperReducer;

    if (isIndianIp !== null) {
      return isIndianIp;
    } else {
      try {
        const response = await isIndianIpCall();
        return response;
      } catch (error) {
        console.log(error);
      }
    }
  },
);
export const fetchEnquiries = createAsyncThunk(
  'splashScreen/fetchEnquiries',
  async payload => {
    const {method, url, refUrl, params, countryProductId = 17} = payload;
    try {
      const response = await enquiriesAPICall(
        method,
        url,
        refUrl,
        params,
        countryProductId,
      );
      console.log(response, 'res 1');
      return response;
    } catch (error) {
      console.log(error, 'error 1');
    }
  },
);
let retryCount = 0; // Initialize retry count
const Max_Retry = 8; // Initialize Max retry count attempt

export const fetchQuotes = createAsyncThunk(
  'splashScreen/fetchQuotes',
  async (payload, {dispatch, getState}) => {
    const {quoteParams: params, refUrl, countryProductId = 17, apiUrl} = payload;

    function retryInBackground(response) {
      try {
        const retry = Boolean(response?.headers?.retry == 'true');
        if (
          response?.headers &&
          retry &&
          (+countryProductId === 1 || +countryProductId === 3) &&
          retryCount < Max_Retry - 1
        ) {
          const delay = 5000; // 10-second delay
          console.log(
            `Retrying in ${delay / 1000} seconds...`,
            response?.headers,
          );
          // Wait for the delay and retry
          const timer = setTimeout(() => {
            retryCount += 1;
            dispatch(
              fetchQuotes({
                quoteParams: params,
                countryProductId,
                refUrl,
              }),
            );
          }, delay);
          StorageUtils.saveDataToStorage(StorageKeys.QUOTES_TIMER, timer);
        } else {
          // Lazy require to break circular dependency: Reducer -> Actions -> Reducer
          const { quoteScreenQuestion } = require('./Reducer');
          dispatch(quoteScreenQuestion({retry: false}));
          retryCount = 0; // Reset retry counter if no retry
        }
      } catch (error) {
        console.error('Error during retry:', error);
      }
    }

    async function fetchAndReturn() {
      try {
        const state = getState(); // This will give you the entire Redux state
        
        // Enhanced debugging
        console.log('=== DEBUGGING QUOTES URL ===');
        console.log('Full state.APIWrapperReducer:', state.APIWrapperReducer);
        console.log('enquiries:', state.APIWrapperReducer?.enquiries);
        console.log('enquiries.enquiries:', state.APIWrapperReducer?.enquiries?.enquiries);
        console.log('payload:', payload);
        console.log('apiUrl from payload:', apiUrl);

        const parentEnquiry = state.APIWrapperReducer?.enquiries?.enquiries?.find(
          singleEnquiry => singleEnquiry?.enquiryType === 'PARENT_ENQUIRY',
        );
        
        console.log('parentEnquiry found:', parentEnquiry);
        console.log('quotesUrl from parentEnquiry:', parentEnquiry?.quotesUrl);

        const quotesUrl = parentEnquiry?.quotesUrl;

        if (!quotesUrl && !apiUrl) {
          console.error('=== ERROR DETAILS ===');
          console.error('quotesUrl:', quotesUrl);
          console.error('apiUrl:', apiUrl);
          console.error('parentEnquiry:', parentEnquiry);
          console.error('Full enquiries array:', state.APIWrapperReducer?.enquiries?.enquiries);
          console.error('Enquiries loading state:', state.APIWrapperReducer?.isEnquiriesLoading);
          
          // Instead of throwing an error, return a rejected promise
          return Promise.reject(new Error('Missing quotesUrl for PARENT_ENQUIRY - enquiries may not be loaded yet'));
        }
        const response = await quotesAPICall({
          url: quotesUrl || apiUrl,
          params,
          countryProductId,
          refUrl,
        });

        // Return the response immediately
        if (+countryProductId == 1) {
          const headers = response?.headers;
          if (headers?.retry) {
            StorageUtils.saveDataToStorage(StorageKeys.SESSION_ID, headers?.sessionid);
          }
          if(response?.data?.plans){
            return {response, data: response?.data?.plans};
          }
          else{
            return {response, data: response?.data};
          }
        }

        if (+countryProductId == 3) {
          const headers = response?.headers;
          if (headers?.retry) {
            StorageUtils.saveDataToStorage(StorageKeys.SESSION_ID, headers?.sessionid);
          }
          return {response, data: response?.data};
        } else {
          return response;
        }
      } catch (error) {
        console.error('Error:', error);
        throw error; // Re-throw to handle elsewhere if necessary
      }
    }

    // First return the value
    const responseObj = await fetchAndReturn();

    if (+countryProductId === 1 || +countryProductId === 3) {
      // Then start retry logic asynchronously in the background

      await retryInBackground(responseObj?.response);
      // Return the initial response immediately
      return responseObj?.data;
    } else {
      // Then start retry logic asynchronously in the background

      await retryInBackground(responseObj);
      // Return the initial response immediately

      return responseObj;
    }
  },
);

export const fetchSortData = createAsyncThunk(
  'splashScreen/fetchSortData',
  async payload => {
    const {enquiryId, url, refUrl} = payload;
    try {
      const response = await getSortDataAPICall(enquiryId, url, refUrl);
      return response;
    } catch (error) {
      console.log(error, '11 error');
    }
  },
);
export const fetchQuotesPageAddons = createAsyncThunk(
  'splashScreen/fetchQuotesPageAddons',
  async payload => {
    const {countryProductId, refUrl} = payload;
    try {
      const response = await getQuotesPageAddons(countryProductId, refUrl);
      return response;
    } catch (error) {
      console.log(error, '11 error');
    }
  },
);
