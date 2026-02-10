import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UserForm_v2 from '../../v3/userFormV2/UserForm_v2';
import { setFormJson, setQueryParams, setUrl, setLoading, setError } from './PreQuoteReducer';
import { getFormJson } from './api/preQuoteApiCall';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import { SafeAreaView } from 'react-native-safe-area-context';
import Loading from '../../v3/userFormV2/component_v2/loading/Loading';


function getPathname(url) {
    try {
        const withoutProtocol = url.replace(/(^\w+:|^)\/\//, '');
        const pathStart = withoutProtocol.indexOf('/');
        if (pathStart === -1) return '/';
        const pathname = withoutProtocol.substring(pathStart);
        return pathname.split(/[?#]/)[0] || '/';
    } catch (e) {
        return '/';
    }
}

function getSearch(url) {
    try {
      // Find the position of "?"
      const queryStart = url.indexOf('?');
      if (queryStart === -1) return ''; // No query string found
  
      // Extract everything after "?"
      let queryPart = url.substring(queryStart + 1);
  
      // Stop before "#" if there's a hash fragment
      const hashIndex = queryPart.indexOf('#');
      if (hashIndex !== -1) {
        queryPart = queryPart.substring(0, hashIndex);
      }
  
      // Return with "?" prefix for consistency
      return '?' + queryPart;
    } catch (e) {
      return '';
    }
  }

const PreQuote_V2 = ({ route, navigation }) => {
    const dispatch = useDispatch();
    const { isLoading, error } = useSelector(state => state.prequote);
    const [retryCount, setRetryCount] = useState(0);
    const [isUserFormReady, setIsUserFormReady] = useState(false);

    const parsedUrl = route?.params?.config?.redirectUrl;

    useEffect(() => {
        const initializeForm = async () => {
            try {
                // Extract route params
                const countryProductId = route?.params?.countryProductId || 1; // Default: Car Insurance (CAR_INSURANCE = 1)
                const apiUrl = route?.params?.config?.url;
                const refererUrl = route?.params?.fallbackRefererurl || route?.params?.config?.redirectUrl;
                const queryParams = route?.params?.queryParams || {};

                // Set URL and query params in Redux
                dispatch(setUrl(refererUrl || ''));
                dispatch(setQueryParams(queryParams));

                // Check if form JSON exists in cache
                const cachedForm = StorageUtils.getDataFromStorage('1'); // Step 1 cache

                if (cachedForm && cachedForm.userForm) {
                    // Use cached form
                    console.log('Loading form from cache');
                    dispatch(setFormJson({
                        userForm: cachedForm.userForm || cachedForm,
                        countryProductId
                    }));
                    setIsUserFormReady(true);
                    return;
                }

                // If API URL is provided, fetch from API
                if (apiUrl) {
                    console.log('Fetching form from API:', apiUrl);
                    await fetchFormFromAPI(apiUrl, refererUrl, countryProductId);
                } else {
                    // Use static form JSON
                    console.log('No API URL provided, using static form JSON');
                    dispatch(setFormJson({
                        userForm: staticFormJson,
                        countryProductId
                    }));
                }
            } catch (err) {
                console.error('Error initializing form:', err);
                dispatch(setError(err?.message || 'Failed to initialize form'));
            }
        };

        initializeForm();
    }, []);


    useEffect(() => {
        const pathname = getPathname(parsedUrl);
        const searchParams = getSearch(parsedUrl);
        StorageUtils.saveDataToStorage(StorageKeys.PREQUOTE_HREF, parsedUrl);
        StorageUtils.saveDataToStorage(StorageKeys.PREQUOTE_PATHNAME, pathname);
        StorageUtils.saveDataToStorage(StorageKeys.PREQUOTE_SEARCH, searchParams);
    }, [parsedUrl])

    /**
     * Fetch form JSON from API with retry logic
     */
    const fetchFormFromAPI = async (url, refUrl, countryProductId, currentRetry = 0) => {
        if (currentRetry >= 3) {
            console.error('Max retries reached');
            dispatch(setError('Failed to fetch form after 3 attempts'));
            dispatch(setLoading(false));
            return;
        }

        try {
            dispatch(setLoading(true));

            const response = await getFormJson(url, refUrl);

            // Check if response is an error
            if (response && response.isError) {
                throw new Error(response.message || 'API returned an error');
            }

            // Handle different response formats
            let formData = null;

            if (response && response.data) {
                // Response has a data property
                formData = response.data;
            } else if (response && (response.userForm || response.screen)) {
                // Response is the form data itself
                formData = response;
            } else if (response) {
                // Try to use response as is
                console.warn('Unexpected response format, using as is:', response);
                formData = response;
            }

            if (formData && !formData.isError) {

                // Cache the response
                let expireInMinutes = 5;
                let step = '1';
                StorageUtils.saveDataToStorage(step, formData, expireInMinutes);
                dispatch(setFormJson({
                    userForm: formData.userForm || formData,
                    countryProductId
                }));

                dispatch(setLoading(false));
                setIsUserFormReady(true);
            } else {
                throw new Error(`Invalid response format. Response: ${JSON.stringify(response)}`);
            }
        } catch (err) {
            console.error(`Error fetching form (attempt ${currentRetry + 1}):`, err);
            console.error('Error details:', {
                message: err?.message,
                code: err?.code,
                response: err?.response,
            });

            // Check if error is UNAUTHORIZED or other non-retryable errors
            const errorCode = err?.code || err?.response?.data?.code;
            const isUnauthorized = errorCode === 'UNAUTHORIZED' || err?.response?.status === 401;

            if (isUnauthorized) {
                console.error('Authorization error - not retrying');
                dispatch(setError('Authorization failed. Using fallback form.'));
                dispatch(setLoading(false));
                return;
            }

            // Update retry count
            const nextRetry = currentRetry + 1;
            setRetryCount(nextRetry);

            // Retry after 1 second
            setTimeout(() => {
                fetchFormFromAPI(url, refUrl, countryProductId, nextRetry);
            }, 1000);
        }
    };

    /**
     * Handle when user closes/toggles the form popup
     */
    const toggleUserPopup = (shouldClose) => {};

    /**
     * Handle SEO content visibility
     */
    const onshowSeoContent = (isShow) => {
        // Handle SEO content show/hide logic if needed
        console.log('SEO Content visibility:', isShow);
    };

    /**
     * Render loading state
     */
    if (isLoading || !isUserFormReady) {
        return (
            <View style={styles.loadingContainer}>
                <Loading/>
            </View>
        );
    }

    /**
     * Render error state
     */
    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Error: {error}</Text>
                <Text style={styles.retryText}>Using fallback form...</Text>
            </View>
        );
    }
    /**
     * Render UserForm_v2
     */
    return (
        <SafeAreaView style={styles.container}>
            <UserForm_v2
                reducer="prequote"
                onshowSeoContent={onshowSeoContent}
                toggleUserPopup={toggleUserPopup}
            />
        </SafeAreaView>
    );
};

export default PreQuote_V2;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff'
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666'
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20
    },
    errorText: {
        fontSize: 16,
        color: '#d32f2f',
        textAlign: 'center',
        marginBottom: 10
    },
    retryText: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center'
    }
});