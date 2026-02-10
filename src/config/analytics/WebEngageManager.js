import WebEngage from 'react-native-webengage';
import {Platform} from 'react-native';
import Configs from '../../api/Configs';
import {GetEncrptedMobileKey} from '../../components/v2/otpScreen/api/apicall';
import StorageKeys from '../../utilities/keys/StorageKeys';
import StorageUtils from '../../utilities/StorageUtils';

const webengage = new WebEngage();

const reserved = {
  PageView: {id: 1, name: 'pageViewed'},
  ProductViewed: {id: 2, name: 'productViewed'},
  NameCaptured: {id: 3, name: 'nameCaptured'},
  PhoneNumberCaptured: {id: 4, name: 'phoneNumberCaptured'},
  EmailCaptured: {id: 5, name: 'emailCaptured'},
  DOBCaptured: {id: 6, name: 'dobCaptured'},
  LeadSubmitted: {id: 7, name: 'leadSubmitted'},
  QuotesViewed: {id: 8, name: 'quotesViewd'},
  QuotesSelected: {id: 9, name: 'quotesSelected'},
  CheckoutStarted: {id: 10, name: 'checkoutStarted'},
  BackedPressed: {id: 11, name: 'backedPressed'},
  DynamicLinkOpened: {id: 12, name: 'dynamicLinkOpened'},
  CheckoutCompleted: {id: 13, name: 'checkoutCompleted'},
  OnboardingScreenSkip: {id: 14, name: 'OnboardingScreenSkip'},
  OnboardingScreenArrowClicked: {id: 15, name: 'OnboardingScreenArrowClicked'},
  OnboardingScreenViewed: {id: 16, name: 'OnboardingScreenViewed'},
};

export const WebEngageManager = () => {
  try {
    const deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
    const storedUserCredential = StorageUtils.getDataFromStorage(
      StorageKeys.USER_CREDENTIAL,
    );
    const countryProductId = StorageUtils.getDataFromStorage(
      StorageKeys.COUNTRYPRODUCT_ID,
    );
    const attPermissionOfUser = StorageUtils.getDataFromStorage(
      StorageKeys.ATT_PERMISSION,
    );
    const ATTPermission = attPermissionOfUser === true;

    const sendEvent = (eventName, params = {}) => {
      try {
        const eventAttributes = {
          platform: Platform.OS,
          sourceId: Configs.sourceId,
          customer_id: storedUserCredential?.userId,
          device_id: deviceUuid ? deviceUuid: 'NA',
          event_data: {...params},
          event_name: eventName,
        };
        console.log('WEBENGAGE EVENT LOG', eventName, params);
        if (ATTPermission) {
          webengage.track(eventName, eventAttributes);
          // appsFlyer.logEvent(
          //   eventName,
          //   eventAttributes,
          //   (res) => {
          //     console.log('APPSFLYER EVENT LOG', res);
          //   },
          //   (err) => {
          //     console.error(err);
          //   }
          // );
        }
      } catch (error) {
        console.log(error);
      }
    };

    const Login = params => {
      console.log('WebEngage User Login', params);
      if (ATTPermission) {
        webengage.user.login(params);
      }
    };

    const Logout = () => {
      console.log('WebEngage User Logout');
      webengage.user.logout();
    };

    const PageView = params => {
      sendEvent(reserved.PageView.name, params);
    };

    const BackPressed = params => {
      sendEvent(reserved.BackedPressed.name, params);
    };

    const ProductViewed = params => {
      sendEvent(reserved.ProductViewed.name, params);
    };

    const JourneyTracking = (field, item) => {
      const event_data = {
        action: 'journeyTracking',
        label: item?.name,
        productId: countryProductId,
      };
      sendEvent(field?.trackingId, event_data);
    };

    const NameCaptured = value => {
      const names = value?.split(' ');
      webengage.user.setFirstName(names[0]);
      if (names[1]) {
        webengage.user.setLastName(names[1]);
      }
      const event_data = {
        action: 'application',
        name: value,
        productId: countryProductId,
      };
      sendEvent(reserved.NameCaptured.name, event_data);
    };

    const EmailCaptured = value => {
      let emailEncryptedKey = '';
      GetEncrptedMobileKey({key: value.toString()})
        .then(res => {
          emailEncryptedKey = res?.EncryptedValue;
          webengage.user.setHashedEmail(emailEncryptedKey);
          const event_data = {
            action: 'application',
            email: emailEncryptedKey,
            productId: countryProductId,
          };
          sendEvent(reserved.EmailCaptured.name, event_data);
        })
        .catch(err => console.log(err));
    };

    const PhoneNumberCaptured = value => {
      let mobileEncryptedKey = '';
      GetEncrptedMobileKey({key: value.toString()})
        .then(res => {
          mobileEncryptedKey = res?.EncryptedValue;
          webengage.user.setHashedPhone(mobileEncryptedKey);
          const event_data = {
            action: 'application',
            phoneNumber: mobileEncryptedKey,
            productId: countryProductId,
          };
          sendEvent(reserved.PhoneNumberCaptured.name, event_data);
        })
        .catch(err => console.log(err));
    };

    const DOBCaptured = value => {
      webengage.user.setBirthDateString(value);
      const event_data = {
        action: 'application',
        dateOfBirth: value,
        productId: countryProductId,
      };
      sendEvent(reserved.DOBCaptured.name, event_data);
    };

    const PersonalDetailsCaptured = params => {
      for (let property in params) {
        switch (property) {
          case 'name':
            NameCaptured(params[property]);
            break;
          case 'email':
            EmailCaptured(params[property]);
            break;
          case 'mobileNumber':
            PhoneNumberCaptured(params[property]);
            break;
          case 'dateOfBirth':
            DOBCaptured(params[property]);
            break;
          default:
            console.log(property, 'Feild is not tracking');
        }
      }
      const event_data = {
        ...params,
        action: 'journeyTracking',
        productId: countryProductId,
      };
      sendEvent(reserved.LeadSubmitted.name, event_data);
    };

    const QuotesViewed = params => {
      const event_data = {
        action: 'application',
        productId: countryProductId,
        ...params,
      };
      sendEvent(reserved.QuotesViewed.name, event_data);
    };

    const QuotesSelected = params => {
      const event_data = {
        action: 'application',
        productId: countryProductId,
        ...params,
      };
      sendEvent(reserved.QuotesSelected.name, event_data);
    };

    const CheckoutStarted = params => {
      const event_data = {
        action: 'application',
        productId: countryProductId,
        ...params,
      };
      sendEvent(reserved.CheckoutStarted.name, event_data);
    };

    const CheckoutCompleted = params => {
      const event_data = {
        action: 'application',
        productid: countryProductId,
        ...params,
      };
      sendEvent(reserved.CheckoutCompleted.name, event_data);
    };

    const DynamicLinkOpened = params => {
      const event_data = {
        action: 'application',
        productid: countryProductId,
        ...params,
      };
      sendEvent(reserved.DynamicLinkOpened.name, event_data);
    };

    const SendEventByWebView = (eventName, eventData) => {
      sendEvent(eventName, eventData);
    };

    const OnboardingScreenSkip = () => {
      sendEvent(reserved.OnboardingScreenSkip.name);
    };

    const OnboardingScreenArrowClicked = () => {
      sendEvent(reserved.OnboardingScreenArrowClicked.name);
    };

    const OnboardingScreenViewed = () => {
      sendEvent(reserved.OnboardingScreenViewed.name);
    };

    return {
      Login,
      Logout,
      PageView,
      JourneyTracking,
      ProductViewed,
      PersonalDetailsCaptured,
      QuotesViewed,
      QuotesSelected,
      CheckoutStarted,
      BackPressed,
      CheckoutCompleted,
      DynamicLinkOpened,
      SendEventByWebView,
      OnboardingScreenSkip,
      OnboardingScreenArrowClicked,
      OnboardingScreenViewed,
    };
  } catch (error) {
    console.log(error, 'error at WebEngageManager');
    return error;
  }
};
