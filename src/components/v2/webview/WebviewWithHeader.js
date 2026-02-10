import {
  Linking,
  Platform,
  RefreshControl,
  ScrollView,
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { WebView } from 'react-native-webview';
import CookieManager from '@react-native-cookies/cookies';
import { getUserAgent } from 'react-native-device-info';

import AppNav from '../../../config/AppNav';
import Configs from '../../../api/Configs';
import { HeaderWithLeftText } from '../../../common/Header';
import Strings from '../../../utilities/Strings';
import { WebEngageManager } from '../../../config/analytics/WebEngageManager';
import {
  URL_CONSTANTS,
  WEBVIEW_MESSAGE_ACTIONS,
  WEBVIEW_MESSAGE_TYPES,
} from './WebviewConstants';
import styles from './styles';
import AppUtils from '../../../utilities/AppUtils';
import URLUtils from '../../../utilities/URLUtils';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys, { TabKeys } from '../../../utilities/keys/RouteKeys';

const WebviewWithHeader = props => {
  const {
    DEEP_LINKABLE_PATHS,
    LOGOUT_PARAM,
    HOME_URLS,
    QA_HOME_URLS,
    MY_ACCOUNT_LOGIN_URL,
    WHATSAPP_URL_SEGMENTS,
    PDF_EXTENSION,
  } = URL_CONSTANTS;

  const { REDIRECT, SET_CHAT_PREFERENCE } = WEBVIEW_MESSAGE_TYPES;
  const { EXPIRED, REJECTED, CLOSE } = WEBVIEW_MESSAGE_ACTIONS;

  const [countryProductId, setCountryProductId] = useState(null);
  const [userAgent, setUserAgent] = useState(null);
  const [cookieString, setCookieString] = useState('');
  const [currentWebViewUrl, setCurrentWebViewUrl] = useState(props.route.params.url);
  const [webViewKey, setWebViewKey] = useState(1);
  const [lastProcessedUrl, setLastProcessedUrl] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const webviewRef = useRef(null);
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const setCookiesInWebView = useCallback(async () => {
    try {
      const baseDomain = Configs.PAYMENT_DOMAIN_URL;
      const baseURL = `https://${baseDomain}`;

      const cookies =
        Platform.OS === 'ios'
          ? await CookieManager.getAll()
          : await CookieManager.get(baseURL);

      const combinedCookieString = Object.entries(cookies)
        .map(([name, cookie]) => {
          const attributes = [
            `${name}=${cookie.value}`,
            `path=${cookie.path || '/'}`,
            `domain=${baseDomain}`,
            `secure=${cookie.secure ?? true}`,
            `HttpOnly=${cookie.httpOnly ?? false}`,
            `SameSite=${cookie.sameSite || 'Strict'}`,
            `expires=${cookie.expires || new Date().toUTCString()}`,
          ].join('; ');
          return attributes;
        })
        .join('; ');

      setCookieString(combinedCookieString);
    } catch (error) {
      console.error('Error setting cookies in WebView:', error);
    }
  }, []);

  const reloadWebview = useCallback(() => {
    setWebViewKey(prev => prev + 1);
  }, []);

  const isDeepLinkableUrl = useCallback(
    (urlToCheck) => {
      if (urlToCheck.includes(URL_CONSTANTS.CHECKOUT_PAGE) && +countryProductId === 4) {
        return false;
      }
      return DEEP_LINKABLE_PATHS.some(path => urlToCheck.includes(path));
    },
    [countryProductId, DEEP_LINKABLE_PATHS]
  );

  const navigateBasedOnDeepLink = useCallback(
    async (urlToDeepLink) => {
      await URLUtils.validateDeepLinkingRedirection(
        navigation,
        AppNav,
        urlToDeepLink,
        props.route.params.isFallbackCase,
        props.route.params.from === 'Recent_Search',
        props.route.params.isPaymentPageVisible,
      );
    },
    [navigation, props.route.params]
  );

  const handleNativeNavigation = useCallback(
    (urlToNavigate) => {
      const strippedUrl = urlToNavigate?.split('?')[0];

      if (
        [...HOME_URLS, ...QA_HOME_URLS].some(url => strippedUrl === url) &&
        navigation.isFocused()
      ) {
        webviewRef.current?.stopLoading();
        StorageUtils.removeDataFromStorage(StorageKeys.UTM_PARAMS);
        navigation.navigate(RouteKeys.PB_TABS);
        return true;
      } else if (
        (strippedUrl === MY_ACCOUNT_LOGIN_URL) &&
        navigation.isFocused()
      ) {
        webviewRef.current?.stopLoading();
        navigation.navigate(RouteKeys.PB_TABS, {activeTab: TabKeys.ACCOUNT});
        return true;
      }
      return false;
    },
    [navigation, HOME_URLS, QA_HOME_URLS, MY_ACCOUNT_LOGIN_URL]
  );

  const handleExternalContent = useCallback(
    (urlToOpen) => {
      if (urlToOpen.includes(PDF_EXTENSION) && Platform.OS !== 'ios') {
        webviewRef.current?.stopLoading();
        AppUtils.openUrl(urlToOpen);
        reloadWebview();
        return true;
      } else if (WHATSAPP_URL_SEGMENTS.some(segment => urlToOpen.includes(segment))) {
        webviewRef.current?.stopLoading();
        const params = URLUtils.getQueryParams(urlToOpen);
        AppUtils.openWhatsApp(params.text, params.phone);
        reloadWebview();
        return true;
      }
      return false;
    },
    [reloadWebview, PDF_EXTENSION, WHATSAPP_URL_SEGMENTS]
  );

  useEffect(() => {
    setCurrentWebViewUrl(props.route.params.url);
  }, [props.route.params.url]);

  useEffect(() => {
    if (isFocused && props.route.params.isPaymentPageVisible) {
      setCookiesInWebView();
    }
  }, [isFocused, props.route.params.isPaymentPageVisible, setCookiesInWebView]);

  useEffect(() => {
    const fetchData = async () => {
      const cachedCountryProductId = StorageUtils.getDataFromStorage(StorageKeys.COUNTRYPRODUCT_ID);
      if (cachedCountryProductId) {
        setCountryProductId(cachedCountryProductId);
      }
      const user_agent = await getUserAgent();
      setUserAgent(user_agent);
    };
    fetchData();
  }, []);

  const onHandleGoBack = useCallback(() => {
    AppUtils.showAlert(
      {
        title: 'Are you sure you want to go back?',
        message: '',
        okMessage: 'OK',
        negativeMessage: '',
        cancelable: true,
      },
      status => {
        if (status) {
          navigation.goBack();
        }
      },
    );
  }, [navigation]);

  const onNavigationStateChange = useCallback(
    async (navState) => {
      const { url: navStateUrl, loading, canGoBack: webViewCanGoBack } = navState;

      if (loading || !navStateUrl) {return;}

      console.log('WebView Navigation:', navStateUrl);

      // Prevent processing the same URL multiple times during a single navigation cycle
      if (lastProcessedUrl === navStateUrl) {
        console.log('URL already processed, returning.');
        return;
      }

      setLastProcessedUrl(navStateUrl);

      if (navStateUrl.includes(LOGOUT_PARAM)) {
        await StorageUtils.removeDataFromStorage(StorageKeys.IS_LOGEDIN);
        navigation.reset({ index: 0, routes: [{ name: RouteKeys.LOGIN }] });
        return;
      }

      if (handleExternalContent(navStateUrl)) {
        return;
      }

      if (isDeepLinkableUrl(navStateUrl) && lastProcessedUrl.split('?')[0] !== navStateUrl.split('?')[0]) {
        await navigateBasedOnDeepLink(navStateUrl);
        return;
      }

      handleNativeNavigation(navStateUrl);
    },
    [
      lastProcessedUrl,
      LOGOUT_PARAM,
      handleExternalContent,
      isDeepLinkableUrl,
      navigateBasedOnDeepLink,
      handleNativeNavigation,
      navigation, // Add navigation to dependencies
    ],
  );

  const onMessageWebView = useCallback(
    async event => {
      const { data } = event.nativeEvent;
      if (!data) {return;}

      try {
        const parsedData = JSON.parse(data);
        if (Array.isArray(parsedData) && parsedData[0]?.webEngageEvent) {
          const { eventName, eventData } = parsedData[0].webEngageEvent;
          const resWeb = WebEngageManager();
            resWeb.SendEventByWebView(eventName, eventData);
          return;
        }

        if (parsedData?.isLogout) {
          StorageUtils.removeDataFromStorage(StorageKeys.IS_LOGEDIN);
          navigation.reset({
            index: 0,
            routes: [{ name: RouteKeys.LOGIN }],
          });
          return;
        }

        // Handle opening external URLs from WebView
        if (parsedData?.[0]?.openUrl) {
          Linking.openURL(parsedData[0].openUrl);
          return;
        }

        // Handle REDIRECT and SET_CHAT_PREFERENCE messages
        if (parsedData?.[0]) {
          const webData = parsedData[0];
          if (webData.type === REDIRECT && webData.config?.url) {
            if (isDeepLinkableUrl(webData.config.url)) {
              await navigateBasedOnDeepLink(webData.config.url);
            }
          } else if (webData.type === SET_CHAT_PREFERENCE) {
            console.log('Set chat preference:', webData.status);
          }
          return;
        }

        switch (data) {
          case EXPIRED:
          case REJECTED:
          case CLOSE:
            navigation.goBack();
            break;
          default:
            console.warn('Unknown WebView message:', data);
            break;
        }
      } catch (err) {
        console.error(`Error processing WebView message: ${err.message}. Raw data: ${data}`);
        switch (data) {
          case EXPIRED:
          case REJECTED:
          case CLOSE:
            navigation.goBack();
            break;
          default:
            break;
        }
      }
    },
    [navigation, isDeepLinkableUrl, navigateBasedOnDeepLink, EXPIRED, REJECTED, CLOSE],
  );


  const onRefreshHandler = useCallback(() => {
    setRefreshing(true);
    webviewRef.current?.reload();
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleNavigateToHome = useCallback(() => {
    navigation.navigate(RouteKeys.PB_TABS);
  }, [navigation]);

  const renderWebview = useCallback(() => {
    const jsCodeUpdated = `
      var nativeAppObject={ exitIntent: function(...args) {
        window.ReactNativeWebView.postMessage(JSON.stringify(args));
      } };
      true;
    `;

    return (
      <WebView
        ref={webviewRef}
        javaScriptEnabled={true}
        key={props.route.params.key}
        source={
          props.route.params.isHtml
            ? { html: currentWebViewUrl }
            : {
                uri: currentWebViewUrl,
                headers: {
                  Cookie: cookieString,
                },
              }
        }
        originWhitelist={['*']}
        injectedJavaScript={jsCodeUpdated}
        onMessage={onMessageWebView}
        onNavigationStateChange={onNavigationStateChange}
        onShouldStartLoadWithRequest={request => {
          if (
            request.url !== 'about:blank' &&
            request.url.includes('Document')
          ) {
            Linking.openURL(request.url);
            return false;
          }
          return true;
        }}
        javaScriptCanOpenWindowsAutomatically={true}
        userAgent={`${userAgent}/PBUAEMobileAppV2`}
        sharedCookiesEnabled={true}
        onHttpError={syntheticEvent => {
          const { nativeEvent } = syntheticEvent;
          console.error('WebView HTTP Error:', nativeEvent);
        }}
        onHttpRedirect={syntheticEvent => {
          const { nativeEvent } = syntheticEvent;
          console.log('WebView HTTP Redirect:', nativeEvent);
        }}
      />
    );
  }, [
    webViewKey,
    currentWebViewUrl,
    cookieString,
    userAgent,
    onMessageWebView,
    onNavigationStateChange,
    props.route.params.isHtml,
  ]);

  return (
    <SafeAreaView style={styles.flex1}>
      <ScrollView
        contentContainerStyle={styles.flex1}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefreshHandler}
          />
        }>
          <HeaderWithLeftText title={Strings.BACK} onPress={onHandleGoBack} />
        {currentWebViewUrl ? renderWebview() : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const headerStyles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
});

export default WebviewWithHeader;
