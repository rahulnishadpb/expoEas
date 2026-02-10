import {isNil} from 'lodash'; // Assuming lodash is installed
import {URLProductMapping, URLProductMappingPreQuotes} from './Constants'; // Assuming Constants is a separate utility
import AppNav from '../config/AppNav'; // Assuming AppNav is a separate configuration
import StorageUtils from './StorageUtils';
import Configs from '../api/Configs';
import StorageKeys from './keys/StorageKeys';
import RouteKeys from './keys/RouteKeys';

/**
 * Utility class for URL parsing and manipulation.
 */
export default class URLUtils {
  /**
   * Get query params.
   * @param {*} url
   */
  static getQueryParams(url) {
    let regex = /[?&]([^=#]+)=([^&#]*)/g,
      params = {},
      match;
    while ((match = regex.exec(url))) {
      params[match[1]] = match[2];
    }
    return params;
  }

  static getEnquiryId = enquiryId => {
    return enquiryId;
  };

  static extractEnquiryIdFromURL = url => {
    const {enquiryId = null, ...rest} = URLUtils.getQueryParams(url);
    if (enquiryId) {
      return enquiryId;
    }
    // Define the regular expression to match any segment followed by the dynamic number
    const regex = /\/([^\/]+)\/([a-z0-9]{32})/;

    // Execute the regular expression on the URL
    const match = url.match(regex);

    // If a match is found, return the second captured group (the dynamic number), otherwise return null
    return match ? match[2] : null;
  };

  static validateURLandGetProductId = url => {
    let res = {
      isValid: false,
      countryProductId: null,
      enquiryId: null,
      journeyEnquirId: null,
    };
    let urlQueryParams = null;
    let enquiryId = null;
    if (url.includes('?')) {
      urlQueryParams = url.split('?')[1];
      url = url.split('?')[0];
    }

    if (url.includes('comparison')) {
      // enquiryId = url.substring(str.indexOf('_') + 1);
      let urlParts = url.split('comparison/');
      if (urlParts.length == 2) {
        enquiryId = urlParts[1];
        url = urlParts[0];
      }
    } else {
      let urlParts = url.split('quotes/');
      if (urlParts.length == 2) {
        enquiryId = urlParts[1];
        url = urlParts[0];
      }
      urlParts = url.split('proposal/');
      if (urlParts.length == 2) {
        enquiryId = urlParts[1];
        url = urlParts[0];
      }
      urlParts = url.split('checkout/');
      if (urlParts.length == 2) {
        enquiryId = urlParts[1];
      }
      urlParts = url.split('proposal/');
      if (urlParts.length == 2) {
        enquiryId = urlParts[1];
      }
      urlParts = url.split('thankyou/');
      if (urlParts.length == 2) {
        if (urlParts[1].includes('?transactionId')) {
          urlParts = urlParts[1].split('?transactionId');
          enquiryId = urlParts[0];
        } else {
          enquiryId = urlParts[1];
        }
      }
    }
    try {
      let urlParts = url.split('/');
      // expecting url length equal to 6;

      if (urlParts.length !== 6 && urlParts.length !== 7) {
        if (urlParts[3] && urlParts[3].includes('motor-warranty')) {
        } else {
          res.isValid = false;
          return res;
        }
      }
      // check if journey is valid...........
      let journeyPrefix = urlParts[3] + '/' + urlParts[4];
      if (urlParts[3] && urlParts[3].includes('motor-warranty')) {
        journeyPrefix = urlParts[3];
      } else if (
        urlParts[3] &&
        urlParts[3].includes('group-health-insurance-hic')
      ) {
        journeyPrefix = urlParts[3];
      }

      if (!isNil(URLProductMapping[journeyPrefix])) {
        let countryProductId = URLProductMapping[journeyPrefix];
        res.countryProductId = countryProductId;
      } else {
        res.isValid = false;
        return res;
      }
      //check if enquiry is valid..........
      if (urlParts[3] && urlParts[3].includes('credit-score') && enquiryId) {
        res.isValid = true;
        res.enquiryId = URLUtils.getEnquiryId(enquiryId);
        res.journeyEnquirId = enquiryId;
      }
      if (urlParts[3] && urlParts[3].includes('motor-warranty') && enquiryId) {
        res.isValid = true;
        res.enquiryId = URLUtils.getEnquiryId(enquiryId);
        res.journeyEnquirId = enquiryId;
      } else if (enquiryId) {
        res.isValid = true;
        res.enquiryId = URLUtils.getEnquiryId(enquiryId);
        res.journeyEnquirId = enquiryId;
      }
      return res;
    } catch (err) {
      console.log('error at UTILS get product', err);
      return err;
    }
  };

  static isOurDomain(url) {
    return url.includes(Configs.DOMAIN_URL);
  }
  /**
   * Validates a deep linking URL and navigates to the appropriate screen or webview.
   * @param {object} navigator - The navigation object (e.g., from React Navigation).
   * @param {object} AppNav - The application navigation configuration.
   * @param {string} url - The deep linking URL.
   * @param {boolean} [isFallbackCase=false] - Indicates if this is a fallback redirection.
   * @param {boolean} [isRecentSearchCase=false] - Indicates if the redirection is from a recent search.
   * @param {boolean} [isPaymentPageVisible=false] - Indicates if the payment page is currently visible.
   */
  // Helper function to determine URL type
  static getUrlType(url) {
    const URL_TYPES = {
      QUOTES: 'quotes/',
      COMPARISON: '/comparison/',
      THANK_YOU: '/thankyou/',
      CHECKOUT: '/checkout/',
      PROPOSAL: '/proposal/',
    };

    for (const [type, path] of Object.entries(URL_TYPES)) {
      if (url?.includes(path)) return type;
    }
    return 'DEFAULT';
  }

  // Helper function to navigate with enquiry validation
  static navigateWithEnquiryCheck(navigator, AppNav, journey, routeName, commonParams, finalUrl, isFallbackCase = false) {
    if (journey.journeyEnquirId) {
      return navigator.navigate(routeName, {
        ...commonParams,
        isNativeScreen: true,
        isFallbackCase,
      });
    }
    return AppNav.navigateToWebview(navigator, {
      ...commonParams,
      url: finalUrl,
    });
  }

  static async validateDeepLinkingRedirection(
    navigator,
    AppNav,
    url,
    isFallbackCase = false,
    isRecentSearchCase = false,
    isPaymentPageVisible = false,
  ) {
    const finalUrl = URLUtils.createWebUrl(url);
    
    // Early return for external domains
    if (!URLUtils.isOurDomain(finalUrl)) {
      return AppNav.navigateToWebview(navigator, {
        url: finalUrl,
        from: 'default_redirection',
      });
    }

    const fromSource = isRecentSearchCase ? 'Recent_Search' : null;

    try {
      // 1. Handle UTM parameters and cleanup
      const urlDetails = URLUtils.urlToUtmParamsMap(url);
      if (urlDetails) {
        StorageUtils.saveDataToStorage(StorageKeys.UTM_PARAMS, urlDetails);
      }

      const quotesTimer = StorageUtils.getDataFromStorage(StorageKeys.QUOTES_TIMER);
      if (quotesTimer) {
        clearTimeout(quotesTimer);
        StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
      }

      // 2. Validate URL and get product/enquiry details
      const journey = URLUtils.validateURLandGetProductId(url);

      if (journey.journeyEnquirId) {
        StorageUtils.saveDataToStorage(StorageKeys.ENQUIRY_ID, journey.journeyEnquirId);
      }
      if (journey.countryProductId) {
        StorageUtils.saveDataToStorage(StorageKeys.COUNTRYPRODUCT_ID, +journey.countryProductId);
      }

      const commonNavigationParams = {
        countryProductId: journey?.countryProductId,
        url: url,
        enquiryId: journey?.journeyEnquirId,
        from: fromSource,
      };

      // 3. Determine navigation path based on URL type
      const urlType = URLUtils.getUrlType(url);

      switch (urlType) {
        case 'QUOTES':
          return URLUtils.navigateWithEnquiryCheck(
            navigator,
            AppNav,
            journey,
            RouteKeys.QUOTES_V2,
            commonNavigationParams,
            finalUrl,
            isFallbackCase
          );

        case 'COMPARISON':
          return URLUtils.navigateWithEnquiryCheck(
            navigator,
            AppNav,
            journey,
            'ComparsionDetails',
            commonNavigationParams,
            finalUrl,
            isFallbackCase
          );

        case 'THANK_YOU': {
          const ThankYouScreen = [14, 22].includes(+journey.countryProductId)
            ? RouteKeys.STATIC_THANK_YOU
            : RouteKeys.THANK_YOU;
          
          return navigator.navigate(ThankYouScreen, {
            ...commonNavigationParams,
            isNativeScreen: true,
          });
        }

        case 'CHECKOUT':
          // Always open checkout in WebView
          return AppNav.navigateToWebview(navigator, {
            ...commonNavigationParams,
            url: finalUrl,
          });

        case 'PROPOSAL':
          return URLUtils.navigateWithEnquiryCheck(
            navigator,
            AppNav,
            journey,
            'Proposal',
            commonNavigationParams,
            finalUrl
          );

        case 'DEFAULT':
        default:
          return URLUtils.handleDefaultRedirection(
            navigator,
            AppNav,
            url,
            finalUrl,
            commonNavigationParams,
            isFallbackCase,
            isPaymentPageVisible
          );
      }
    } catch (error) {
      console.error('validateDeepLinkingRedirection error:', error);
      // Fallback to webview on error
      return AppNav.navigateToWebview(navigator, {
        url: finalUrl,
        from: 'error_fallback',
      });
    }
  }

  // Extracted default redirection logic for better organization
  static handleDefaultRedirection(
    navigator,
    AppNav,
    url,
    finalUrl,
    commonNavigationParams,
    isFallbackCase,
    isPaymentPageVisible
  ) {
    try {
      const urlQueryParams = URLUtils.getQueryParams(url);
      const enquiryId = urlQueryParams.enquiryId || null;
      const newUrl = url.split('?')[0];
      const newMapKey = newUrl?.split('policybazaar.ae/')[1];

      if (newMapKey) {
        StorageUtils.saveDataToStorage(
          StorageKeys.COUNTRYPRODUCT_ID,
          URLProductMappingPreQuotes[newMapKey],
        );
      }

      const homeJsonCachedData = StorageUtils.getDataFromStorage(StorageKeys.HOMEJSON_DATA);

      if (!homeJsonCachedData) {
        return AppNav.navigateToWebview(navigator, {
          ...commonNavigationParams,
          url: finalUrl,
          isFallbackCase,
        });
      }

      const product = homeJsonCachedData.data?.find(item => item?.type === 'INSURANCE');
      const singleContent = product?.content?.find(contentItem => 
        contentItem?.next?.headers?.countryProductID == URLProductMappingPreQuotes[newMapKey]
      );

      if (product && !singleContent && !isPaymentPageVisible) {
        return AppNav.navigateToWebview(navigator, {
          url: finalUrl,
          from: 'default_redirection',
        });
      }

      if (singleContent) {
        const questionContainerParams = {
          config: singleContent.next.config,
          countryProductId: `${URLProductMappingPreQuotes[newMapKey]}`,
          ...(enquiryId && {
            fallbackRefererurl: url,
            fallbackEnquiryId: enquiryId,
          }),
        };
        return navigator.navigate(RouteKeys.QUESTION_CONTAINER, questionContainerParams);
      }

      return AppNav.navigateToWebview(navigator, {
        ...commonNavigationParams,
        url: finalUrl,
        isFallbackCase,
      });
    } catch (error) {
      console.error('Error in default URL handling:', error);
      return AppNav.navigateToWebview(navigator, {
        ...commonNavigationParams,
        url: finalUrl,
        isFallbackCase,
      });
    }
  }
  static getQueryParam = (url, key) => {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.searchParams.get(key); // returns string | null
    } catch (e) {
      console.warn('Invalid URL:', url, e);
      return null;
    }
  };

  static createWebUrl(url) {
    try {
      // Break URL into base + query
      const [baseUrl, queryString] = url.split('?');
      const existingParams = {};

      if (queryString) {
        queryString.split('&').forEach(pair => {
          const [key, value] = pair.split('=');
          existingParams[decodeURIComponent(key)] = decodeURIComponent(
            value || '',
          );
        });
      }

      // Fetch values from storage
      let deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
      let deviceId = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_ID);
      let authorization = StorageUtils.getDataFromStorage(
        StorageKeys.AUTHORIZATION,
      );
      const pbSource = 'MOBILEAPP';

      const paramsObj = {
        deviceUuid,
        deviceId,
        authorization,
        pbSource,
      };

      // Append only if not already present
      Object.entries(paramsObj).forEach(([key, val]) => {
        if (val && !existingParams[key]) {
          existingParams[key] = val;
        }
      });

      // Build final query string
      const finalQuery = Object.entries(existingParams)
        .map(
          ([key, val]) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(val)}`,
        )
        .join('&');

      return finalQuery ? `${baseUrl}?${finalQuery}` : baseUrl;
    } catch (e) {
      console.warn('Invalid URL in createWebUrl:', url, e);
      return url;
    }
  }

  static urlToUtmParamsMap = url => {
    let urlQueryParams = URLUtils.getQueryParams(url);
    if (urlQueryParams && Object.keys(urlQueryParams).length > 0) {
      let utmObject = {};
      let utmKeyMap = {
        utm_campaign: 'utmCampaign',
        utm_medium: 'utmMedium',
        utm_source: 'utmSource',
        utm_term: 'utmTerm',
      };
      Object.entries(urlQueryParams).map(([key, value]) => {
        if (utmKeyMap[key]) {
          utmObject[utmKeyMap[key]] = value;
        }
      });
      return utmObject;
    }

    return null;
  };

  static appendUTMParams(url, params) {
    let updatedUrl = url;

    // Construct the UTM parameters string
    const utmParams = Object.entries(params)
      .map(([key, value]) => `${key}=${value}`)
      .join('&');

    // Check if URL already contains query parameters
    const hasQueryParams = url.includes('?');

    // Append UTM parameters to the URL
    if (hasQueryParams) {
      // If URL already contains query parameters, append UTM parameters with '&'
      updatedUrl += `&${utmParams}`;
    } else {
      // If URL doesn't have query parameters, append UTM parameters with '?'
      updatedUrl += `?${utmParams}`;
    }

    return updatedUrl;
  }

  static validateFallbackRedirection = async (navigator, fallback = null) => {
    if (fallback?.subType && fallback.subType == 'PREQUOTE') {
      let url = fallback.config.url;
      const {enquiryId = null, ...rest} = URLUtils.getQueryParams(url);

      if (url.includes('?')) {
        url = url.split('?')[0];
      }
      let newMapKey = url.split('policybazaar.ae/')[1];
      try {
        StorageUtils.saveDataToStorage(
          StorageKeys.COUNTRYPRODUCT_ID,
          URLProductMappingPreQuotes[newMapKey],
        );
        let homeJsonCachedData = StorageUtils.getDataFromStorage(
          StorageKeys.HOMEJSON_DATA,
        );
        if (homeJsonCachedData) {
          let product = homeJsonCachedData?.data?.find(
            item => item?.type == 'INSURANCE',
          );
          let singleContent = product?.content?.find(
            singleContent =>
              singleContent?.next?.headers?.countryProductID ==
              URLProductMappingPreQuotes[newMapKey],
          );

          if (product && singleContent) {
            navigator.navigate(RouteKeys.QUESTION_CONTAINER, {
              config: singleContent.next.config,
              countryProductId: `${URLProductMappingPreQuotes[newMapKey]}`,
              fallbackRefererurl: fallback.config.url,
              fallbackEnquiryId: enquiryId,
            });
          }
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      URLUtils.validateDeepLinkingRedirection(
        navigator,
        AppNav,
        fallback.config.url,
        true,
      );
    }
  };

  static goToNext = (navigator, next) => {
    if (
      next.type === 'REDIRECT' &&
      next?.config?.url
    ) {
      if (next.enquiryId) {
        StorageUtils.saveDataToStorage(
          StorageKeys.ENQUIRY_ID,
          next.enquiryId,
        );
      }
      URLUtils.validateDeepLinkingRedirection(
        navigator,
        AppNav,
        next.config.url,
      );
    }
  }
}
