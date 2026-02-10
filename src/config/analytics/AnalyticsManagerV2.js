import Configs from '../../api/Configs';
import {Platform} from 'react-native';
import {getAnalytics} from '@react-native-firebase/analytics';
import {getApp} from '@react-native-firebase/app';
import StorageKeys from '../../utilities/keys/StorageKeys';
import StorageUtils from '../../utilities/StorageUtils';
import { logEvent } from '@react-native-firebase/analytics';
const reserved = {
  Login: {id: 1, name: 'Login'},
  VerifyOTP: {id: 2, name: 'VerifyOTP'},
  ResendOTP: {id: 3, name: 'ResendOTP'},
  Registation: {id: 4, name: ' Registation'},
  TabView: {id: 5, name: 'TabView'},
  HomeScreenIcon1Click: {id: 6, name: 'home_screen_icon1_click'},
  OfferCard: {id: 7, name: 'OfferCard'},
  PopularCard: {id: 8, name: ' PopularCard'},
  PageView: {id: 9, name: 'PageView'},
  LogOut: {id: 10, name: 'LogOut'},
  TalkToExpert: {id: 11, name: 'TalkToExpert'},
  CallExpert: {id: 12, name: 'CallExpert'},
  ChatExpert: {id: 13, name: 'ChatExpert'},
  RaiseQuery: {id: 14, name: 'RaiseQuery'},
  AppUpdate: {id: 15, name: 'app_force_update'},
  HomeScreenView: {id: 16, name: 'home_screen_view'},
  CheckoutView: {id: 17, name: 'checkout_view'},
  QuotesView: {id: 18, name: 'quotes_view'},
  RecentSearchView: {id: 19, name: 'recent_search_view'},
  ThankyouPageView: {id: 20, name: 'thank_you_view'},
  HomeScreenBanner1Click: {id: 21, name: 'home_screen_banner1_click'},
  MyAccountClickHome: {id: 22, name: 'myaccount_click_home'},
  CustomerShowingInterest: {id: 23, name: 'cust_with_interest'},
  LastPreQuotesView: {id: 24, name: 'last_pre_quotes_view'},
  LogScreenView: {id: 25, name: 'log_screen_view'},
  DynamicLinkOpen: {id: 26, name: 'custom_dynamic_link_open'},
};
export const AnalyticsManagerV2 = async () => {
  try {
    const deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
    const storedUserCredential = StorageUtils.getDataFromStorage(StorageKeys.USER_CREDENTIAL);
    // Get the default Firebase app instance
    const app = getApp();
    // Get the analytics instance
    const analytics = getAnalytics(app);
    if (storedUserCredential) {
      const login = async params => {
        try {
          await logEvent(analytics, reserved.Login.name, {
            id: reserved.Login.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const VerifyOTP = async params => {
        try {
          await logEvent(analytics, reserved.VerifyOTP.name, {
            id: reserved.VerifyOTP.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const ResendOTP = async params => {
        try {
          await logEvent(analytics, reserved.ResendOTP.name, {
            id: reserved.ResendOTP.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const Registation = async params => {
        try {
          await logEvent(analytics, reserved.Registation.name, {
            id: reserved.Registation.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const TabView = async params => {
        try {
          await logEvent(analytics, reserved.TabView.name, {
            id: reserved.TabView.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const HomeScreenIcon1Click = async params => {
        try {
          await logEvent(analytics, 
            reserved.HomeScreenIcon1Click.name,
            {
              id: reserved.id,
              platform: Platform.OS,
              sourceId: Configs.sourceId,
              customer_id: storedUserCredential?.userId,
              device_id: deviceUuid ? deviceUuid : 'NA',
              ...params,
            },
          );
        } catch (error) {
          console.log(error);
        }
      };
      const OfferCard = async params => {
        try {
          await logEvent(analytics, reserved.OfferCard.name, {
            id: reserved.OfferCard.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const PopularCard = async params => {
        try {
          await logEvent(analytics, reserved.PopularCard.name, {
            id: reserved.PopularCard.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const PageView = async params => {
        try {
          await logEvent(analytics, reserved.PageView.name, {
            id: reserved.PageView.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const LogOut = async params => {
        try {
          await logEvent(analytics, reserved.LogOut.name, {
            id: reserved.LogOut.id,
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const TalkToExpert = async params => {
        try {
          await logEvent(analytics, reserved.TalkToExpert.name, {
            id: reserved.TalkToExpert.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const CallExpert = async params => {
        try {
          await logEvent(analytics, reserved.CallExpert.name, {
            id: reserved.CallExpert.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const ChatExpert = async params => {
        try {
          await logEvent(analytics, reserved.ChatExpert.name, {
            id: reserved.ChatExpert.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const RaiseQuery = async params => {
        try {
          await logEvent(analytics, reserved.RaiseQuery.name, {
            id: reserved.RaiseQuery.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const AppUpdate = async params => {
        try {
          await logEvent(analytics, reserved.AppUpdate.name, {
            id: reserved.AppUpdate.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const HomeScreenView = async params => {
        try {
          await logEvent(analytics, reserved.HomeScreenView.name, {
            id: reserved.HomeScreenView.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const CheckoutView = async params => {
        try {
          await logEvent(analytics, reserved.CheckoutView.name, {
            id: reserved.CheckoutView.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const QuotesView = async params => {
        try {
          await logEvent(analytics, reserved.QuotesView.name, {
            id: reserved.QuotesView.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const RecentSearchView = async params => {
        try {
          await logEvent(analytics, 
            reserved.RecentSearchView.name,
            {
              id: reserved.RecentSearchView.id,
              platform: Platform.OS,
              sourceId: Configs.sourceId,
              customer_id: storedUserCredential?.userId,
              device_id: deviceUuid ? deviceUuid : 'NA',
              ...params,
            },
          );
        } catch (error) {
          console.log(error);
        }
      };
      const ThankyouPageView = async params => {
        try {
          await logEvent(analytics, 
            reserved.ThankyouPageView.name,
            {
              id: reserved.id,
              platform: Platform.OS,
              sourceId: Configs.sourceId,
              customer_id: storedUserCredential?.userId,
              device_id: deviceUuid ? deviceUuid : 'NA',
              ...params,
            },
          );
        } catch (error) {
          console.log(error);
        }
      };
      const HomeScreenBanner1Click = async params => {
        try {
          await logEvent(analytics, 
            reserved.HomeScreenBanner1Click.name,
            {
              id: reserved.id,
              platform: Platform.OS,
              sourceId: Configs.sourceId,
              customer_id: storedUserCredential?.userId,
              device_id: deviceUuid ? deviceUuid : 'NA',
              ...params,
            },
          );
        } catch (error) {
          console.log(error);
        }
      };
      const MyAccountClickHome = async params => {
        try {
          await logEvent(analytics, 
            reserved.MyAccountClickHome.name,
            {
              id: reserved.id,
              platform: Platform.OS,
              sourceId: Configs.sourceId,
              customer_id: storedUserCredential?.userId,
              device_id: deviceUuid ? deviceUuid : 'NA',
              ...params,
            },
          );
        } catch (error) {
          console.log(error);
        }
      };
      const CustomerShowingInterest = async params => {
        try {
          await logEvent(analytics, 
            reserved.CustomerShowingInterest.name,
            {
              id: reserved.id,
              platform: Platform.OS,
              sourceId: Configs.sourceId,
              customer_id: storedUserCredential?.userId,
              device_id: deviceUuid ? deviceUuid : 'NA',
              ...params,
            },
          );
        } catch (error) {
          console.log(error);
        }
      };
      const LastPreQuotesView = async params => {
        try {
          await logEvent(analytics, 
            reserved.LastPreQuotesView.name,
            {
              id: reserved.id,
              platform: Platform.OS,
              sourceId: Configs.sourceId,
              customer_id: storedUserCredential?.userId,
              device_id: deviceUuid ? deviceUuid : 'NA',
              ...params,
            },
          );
        } catch (error) {
          console.log(error);
        }
      };
      const LogScreenView = async params => {
        try {
          await logEvent(analytics, reserved.LogScreenView.name, {
            id: reserved.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      const DynamicLinkOpen = async params => {
        try {
          await logEvent(analytics, reserved.DynamicLinkOpen.name, {
            id: reserved.id,
            platform: Platform.OS,
            sourceId: Configs.sourceId,
            customer_id: storedUserCredential?.userId,
            device_id: deviceUuid ? deviceUuid : 'NA',
            ...params,
          });
        } catch (error) {
          console.log(error);
        }
      };
      return {
        login,
        VerifyOTP,
        ResendOTP,
        Registation,
        TabView,
        HomeScreenIcon1Click,
        OfferCard,
        PopularCard,
        PageView,
        LogOut,
        TalkToExpert,
        CallExpert,
        ChatExpert,
        RaiseQuery,
        AppUpdate,
        HomeScreenView,
        CheckoutView,
        QuotesView,
        RecentSearchView,
        ThankyouPageView,
        HomeScreenBanner1Click,
        MyAccountClickHome,
        CustomerShowingInterest,
        LastPreQuotesView,
        LogScreenView,
        DynamicLinkOpen,
      };
    }
  } catch (error) {
    console.log(error, 'error at AnalyticsManagerV2');
    return error;
  }
};
