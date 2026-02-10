import * as Sentry from '@sentry/react-native';

import {Alert, BackHandler, Linking, Platform, StatusBar} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {
  getEnquiryDetailsByEvent,
  getUserProfileData,
} from './src/components/v2/home/api/homeApiCall';
import * as Updates from 'expo-updates';

import {AnalyticsManagerV2} from './src/config/analytics/AnalyticsManagerV2';
import AppNav from './src/config/AppNav';
import Configs from './src/api/Configs';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {KeyboardProvider} from 'react-native-keyboard-controller';
import {MenuProvider} from 'react-native-popup-menu';
import {NavigationContainer} from '@react-navigation/native';
import {PersistGate} from 'redux-persist/integration/react';
import {Provider} from 'react-redux';
import appsFlyer from 'react-native-appsflyer';
import {getMyAccountTokenFromShortToken} from './src/components/v2/login/api/loginApiCall';
import jwt_decode from 'jwt-decode';
import { persistStore } from 'redux-persist';
import store from './store';
import StorageUtils from './src/utilities/StorageUtils';
import URLUtils from './src/utilities/URLUtils';
import JailMonkey from 'jail-monkey'
import RootDetectionPopup from './src/common/security/RootDetectionPopup';
import StorageKeys from './src/utilities/keys/StorageKeys';
import RouteKeys from './src/utilities/keys/RouteKeys';
import {requestTrackingPermission, getTrackingStatus} from 'react-native-tracking-transparency';
import MyStack from './MyStack';

const updates = {
      channel: Updates.channel,
      runtime: Updates.runtimeVersion,
    };
Alert.alert('Updates', JSON.stringify(updates));


let App = () => {
  let persistor = persistStore(store);
  const routeNameRef = useRef();
  const navigationRef = useRef();
  const [isNavigationReady, setIsNavigationReady] = useState(false);
  const initialUrlRef = useRef(null);
  const linkingSubscriptionRef = useRef(null);
  const [rootedDevice, setRootedDevice] = useState(false);

  // Request App Tracking Transparency permission (iOS only)
  useEffect(() => {
    const requestATTPermission = async () => {
      if (Platform.OS === 'ios') {
        try {
          const currentStatus = await getTrackingStatus();
          console.log('Current ATT status:', currentStatus);
          
          let finalStatus = currentStatus;
          
          if (currentStatus === 'not-determined') {
            finalStatus = await requestTrackingPermission();
            console.log('ATT Permission request result:', finalStatus);
          } else {
            console.log('ATT Permission already determined, using existing status:', currentStatus);
          }
          
          const isAuthorized = finalStatus === 'authorized';
          StorageUtils.saveDataToStorage(StorageKeys.ATT_PERMISSION, isAuthorized);
          console.log('ATT Permission stored:', isAuthorized);
        } catch (error) {
          console.error('Error requesting ATT permission:', error);
          StorageUtils.saveDataToStorage(StorageKeys.ATT_PERMISSION, false);
        }
      }
    };

    requestATTPermission();
  }, []);

  // Initialize AppsFlyer
  useEffect(() => {
    appsFlyer.initSdk(
      {
        devKey: Configs.APPS_FLYER_KEY,
        isDebug: false,
        appId:
          Platform.OS === 'ios'
            ? Configs.APPS_FLYER_APP_ID_IOS
            : Configs.APPS_FLYER_APP_ID_ANDROID,
        onInstallConversionDataListener: true,
        onDeepLinkListener: true,
        timeToWaitForATTUserAuthorization: 10,
      },
      result => {
        console.log('AppsFlyer SDK initialized:', result);
        appsFlyer.getAppsFlyerUID((error, appsFlyerId) => {
          if (error) {
            console.error('Error getting AppsFlyer ID:', error);
          } else {
            console.log('AppsFlyer ID:', appsFlyerId);
            StorageUtils.saveDataToStorage(StorageKeys.APPS_FLYER_ID, appsFlyerId);
          }
        });
      },
      error => console.error('AppsFlyer initialization error:', error),
    );
  }, []);

  // For Detection rooted Device
  useEffect(() => {
    if (Platform.OS == 'android' &&  JailMonkey.isJailBroken()) {
      setRootedDevice(true);
    }
  }, [])

  if (!__DEV__) {
    console.log = console.warn = () => {};
  }
  // Check if URL should be opened externally
  const shouldRedirectExternally = async url => {
    if (!url) return false;
    try {
      if (!url.includes(Configs.DOMAIN_URL)) {
        return true;
      }
      if (
        url.includes('OfflineAffiliate') ||
        url.includes('_pos') ||
        url.includes('_posp ')
      ) {
        return true;
      }

      const enquiryId = URLUtils.extractEnquiryIdFromURL(url);
      if (enquiryId) {
        const storedUserCredential = StorageUtils.getDataFromStorage(
          StorageKeys.USER_CREDENTIAL,
        );
        if (storedUserCredential?.userId) {
          const response = await getEnquiryDetailsByEvent({
            enquiryId,
            event: 'MASKED_MOBILE_NUMBER',
          });
          if (
            response?.userId &&
            storedUserCredential.userId !== response.userId
          ) {
            return true;
          }
        }
      }
      else{
        return false;
      }
    } catch (error) {
      console.error('Error checking external redirect:', error);
      return false;
    }
  };

  // Open URL in external browser
  const openExternalUrl = async url => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error('Failed to open external URL:', error);
    }
  };

  // Handle internal app navigation
  const handleInternalNavigation = async url => {
    try {
      const storedUserCredential = StorageUtils.getDataFromStorage(
        StorageKeys.USER_CREDENTIAL,
      );
      if (storedUserCredential && !url.includes('/whatsapp')) {
        await URLUtils.validateDeepLinkingRedirection(
          navigationRef.current,
          AppNav,
          url,
          false,
        );
      }
    } catch (error) {
      console.error('Internal navigation error:', error);
    }
  };

  // Handle unauthenticated user flow
  const handleUnauthenticatedUser = async url => {
    if (!url.includes('/whatsapp')) {
      return redirectToLogin(url);
    }

    try {
      // Extract and validate data from URL
      const {data: shortToken} = URLUtils.getQueryParams(url);
      if (!shortToken) {
        throw new Error('Missing short token in URL');
      }

      // Fetch token and user profile
      const {token} = await getMyAccountTokenFromShortToken({shortToken});
      if (!token) {
        throw new Error('Failed to retrieve authentication token');
      }
      // Decode token and calculate expiration
      const decodedToken = jwt_decode(token);
      const expireInMinutes = decodedToken.exp / 60;
      StorageUtils.saveDataToStorage(
        StorageKeys.USER_CREDENTIAL,
        {...decodedToken, token},
        expireInMinutes,
      );
      const profileResponse = await getUserProfileData();
      const mobileNumber = extractMobileNumber(profileResponse);

      // Save user data to cache
      cacheUserData({
        decodedToken,
        token,
        mobileNumber,
        expireInMinutes,
      });

      // Navigate based on user status
      navigateAfterAuthentication(decodedToken, mobileNumber);
    } catch (error) {
      console.error('WhatsApp authentication failed:', error);
      redirectToLogin(url);
    }
  };

  // Helper functions for better separation of concerns
  const extractMobileNumber = profileResponse => {
    const {primaryMobileNumber: {value: maskedMobileNumber = ''} = {}} =
      profileResponse;
    if (!maskedMobileNumber.includes('+971-')) {
      throw new Error('Unexpected mobile number format');
    }
    return maskedMobileNumber.split('+971-')[1];
  };

  const cacheUserData = ({
    decodedToken,
    token,
    mobileNumber,
    expireInMinutes,
  }) => {
      StorageUtils.saveDataToStorage(
        StorageKeys.ISLOGEDIN_MOBILE_NUMBER,
        mobileNumber,
        expireInMinutes,
      ),
      StorageUtils.saveDataToStorage(
        StorageKeys.IS_LOGEDIN,
        {number: mobileNumber},
        expireInMinutes,
      ),
      StorageUtils.saveDataToStorage(StorageKeys.USER_ID, decodedToken.userId, expireInMinutes);
      StorageUtils.saveDataToStorage(StorageKeys.ISWHATSAPP_LOG, {status: true}, expireInMinutes);
  }

  const navigateAfterAuthentication = (decodedToken, mobileNumber) => {
    const navigationParams = decodedToken.userId
      ? {index: 0, routes: [{name: RouteKeys.PB_TABS}]}
      : {index: 0, routes: [{name: RouteKeys.SIGN_UP, params: {mobileNumber}}]};

    navigationRef.current?.reset(navigationParams);
  };

  // Redirect to login screen
  const redirectToLogin = url => {
    if (!navigationRef.current) {
      console.warn('Navigation ref not available yet');
      return;
    }
  };

  // Main deep link handler
  const handleDeepLink = async url => {
    if (!url) {
      console.log('Received empty URL');
      return;
    }

    if(url.includes("onelink")){
      return;
    }

    console.log('Processing deep link:', url);

    try {
      if (await shouldRedirectExternally(url)) {
        await openExternalUrl(url);
        return;
      }

      const [isLoggedIn, storedUserCredential] = await Promise.all([
        StorageUtils.getDataFromStorage(StorageKeys.IS_LOGEDIN),
        StorageUtils.getDataFromStorage(StorageKeys.USER_CREDENTIAL),
      ]);

      if (storedUserCredential) {
        StorageUtils.removeDataFromStorage(StorageKeys.UTM_PARAMS);
        // await navigationRef.current?.navigate(RouteKeys.PB_TABS, {
        //   isFromDynamicLink: true,
        //   isWhatsAppLog: url.includes('/whatsapp'),
        // });
        const baseUrl = url.split('?')[0];
        if(baseUrl != Configs.DOMAIN_URL)
          await handleInternalNavigation(url);
      } else {
        await handleUnauthenticatedUser(url);
      }
    } catch (error) {
      console.error('Deep link processing error:', error);
    }
  };

  // Enhanced URL handling with navigation ready check
  const handleInitialURL = async () => {
    let retries = 3;
    let url = null;

    while (retries > 0) {
      try {
        const linkingUrl = await Linking.getInitialURL();
        if (linkingUrl) {
          url =
            Platform.OS === 'ios'
              ? linkingUrl.replace('policybazaar://', 'https://')
              : linkingUrl;
          break;
        }
      } catch (error) {
        console.error(`Attempt ${4 - retries} failed:`, error);
        retries--;
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }

    if (url) {
      if (isNavigationReady) {
        await handleDeepLink(url);
      } else {
        initialUrlRef.current = url;
        console.log('Storing initial URL for later processing:', url);
      }
    } else {
      console.log('No initial URL found');
    }
  };

  // Set up all link listeners
  useEffect(() => {
    const setupDeepLinking = async () => {
      // Regular URL listener
      const linkingListener = ({url}) => {
        if (url) {
          const processedUrl =
            Platform.OS === 'ios'
              ? url.replace('policybazaar://', 'https://')
              : url;
          console.log('Received URL event:', processedUrl);
          if (isNavigationReady) {
            handleDeepLink(processedUrl);
          } else {
            initialUrlRef.current = processedUrl;
            console.log('Storing URL (navigation not ready yet)');
          }
        }
      };

      linkingSubscriptionRef.current = Linking.addEventListener(
        'url',
        linkingListener,
      );

      // Handle initial URL
      await handleInitialURL();
    };

    setupDeepLinking();

    return () => {
      if (linkingSubscriptionRef.current) {
        linkingSubscriptionRef.current.remove();
      }
    };
  }, [isNavigationReady]);

  // Handle initial URL when navigation becomes ready
  useEffect(() => {
    if (isNavigationReady && initialUrlRef.current) {
      console.log(
        'Navigation ready, processing stored URL:',
        initialUrlRef.current,
      );
      handleDeepLink(initialUrlRef.current);
      initialUrlRef.current = null;
    }
  }, [isNavigationReady]);

  // NavigationContainer linking configuration
  const linking = {
    prefixes: ['pb://', 'https://*.policybazaar.ae'],
    async getInitialURL() {
      try {
        const url = await Linking.getInitialURL();
        return url
          ? Platform.OS === 'ios'
            ? url.replace('policybazaar://', 'https://')
            : url
          : null;
      } catch (error) {
        console.error('getInitialURL error:', error);
        return null;
      }
    },
    subscribe(listener) {
      const onUrl = ({url}) => {
        if (url) {
          const processedUrl =
            Platform.OS === 'ios'
              ? url.replace('policybazaar://', 'https://')
              : url;
          listener(processedUrl);
        }
      };

      const subscription = Linking.addEventListener('url', onUrl);

      return () => {
        subscription.remove();
      };
    },
  };

  if (rootedDevice) {
      return <RootDetectionPopup/>;
  }
  
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <KeyboardProvider>
        <MenuProvider
          customStyles={menuProviderStyles}
          backHandler={true}
          backdrop={menuProviderStyles}>
          <StatusBar barStyle={'dark-content'} hidden={false} />
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <NavigationContainer
                onReady={() => {
                  console.log('NavigationContainer is now ready');
                  setIsNavigationReady(true);
                  routeNameRef.current =
                    navigationRef.current?.getCurrentRoute()?.name;
                }}
                onStateChange={async () => {
                  const currentRoute = navigationRef?.current?.getCurrentRoute();

                  if (!currentRoute) return;
          
                  const { name: currentRouteName, params } = currentRoute;
                  const previousRouteName = routeNameRef.current;
                  console.log('previousRouteName',  params);

                  if (params?.rediectUrl) {
                    StorageUtils.saveDataToStorage(StorageKeys.REFERER_URL, params?.rediectUrl);
                  } else if  (params?.config?.rediectUrl) {
                    StorageUtils.saveDataToStorage(StorageKeys.REFERER_URL, params?.config?.rediectUrl);
                  } else if (params?.url) {
                    //store the url in the storage
                    StorageUtils.saveDataToStorage(StorageKeys.REFERER_URL, params?.url);
                  } else if (params?.config?.url) {
                    //store the from in the storage
                    StorageUtils.saveDataToStorage(StorageKeys.REFERER_URL, params?.config?.url);
                  } else if (params?.refUrl) {
                    //store the fallbackRefererurl in the storage
                    StorageUtils.saveDataToStorage(StorageKeys.REFERER_URL, params?.refUrl);
                  }

                  if (previousRouteName !== currentRouteName) {
                    try {
                      const analytics = await AnalyticsManagerV2();
                      analytics?.LogScreenView({
                        screen_name: currentRouteName,
                        screen_class: currentRouteName,
                      });
                    } catch (error) {
                      console.error('Screen view analytics error:', error);
                    }
                  }
                  routeNameRef.current = currentRouteName;
                }}
                ref={navigationRef}
                linking={linking}>
                <MyStack/>
              </NavigationContainer>
            </PersistGate>
          </Provider>
        </MenuProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
};

export default Sentry.wrap(App);

const menuProviderStyles = {
  backdrop: {
    backgroundColor: '#000',
    opacity: 0.3,
  },
};
