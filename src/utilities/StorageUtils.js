import ExpireStorage, {SecureExpireStorage} from './ExpireStorage'; // Assuming ExpireStorage is a separate utility
import {persistStore} from 'redux-persist';
import {clearMyAccountQuestion} from '../components/v2/myAccount/Reducer';
import {clearLoginReducer} from '../components/v2/login/Reducer';
import {
  clearJourneyQuestion,
  indivisuallScreenQuetion,
} from '../components/v2/quetionContainer/Reducer';
import {Nationality_NAME_IMAGE_ID} from './Constants'; // Assuming Constants is a separate utility
import FormPrefillUtils from './FormPrefillUtils';
import ValidationUtils from './ValidationUtils';
import StorageKeys, {SecureStorageKeys} from './keys/StorageKeys';
import RouteKeys from './keys/RouteKeys';
export default class StorageUtils {
  static saveDataToStorage = (key, data, expireInMinutes = 525600) => {
    try {
      if (data) {
        const isSecure = SecureStorageKeys.includes(key);
        if (isSecure) {
          SecureExpireStorage.setItem(key, data, expireInMinutes);
          // Also save to regular storage as fallback for iOS issues
          ExpireStorage.setItem(`${key}_backup`, data, expireInMinutes);
        } else {
          ExpireStorage.setItem(key, data, expireInMinutes);
        }
      }
    } catch (error) {
      console.error('Error saving data to cache:', error);
    }
  };

  static getDataFromStorage = key => {
    try {
      let data = null;
      const isSecure = SecureStorageKeys.includes(key);
      if (isSecure) {
        data = SecureExpireStorage.getItem(key);
        // If secure storage fails, try backup from regular storage (iOS fallback)
        if (!data) {
          data = ExpireStorage.getItem(`${key}_backup`);
        }
      } else {
        data = ExpireStorage.getItem(key);
      }
      return data ? data?.value || data : null;
    } catch (error) {
      console.error('Error retrieving data from cache:', error);
      return null;
    }
  };

  static removeDataFromStorage = key => {
    try {
      let data = null;
      if (SecureStorageKeys.includes(key)) {
        data = SecureExpireStorage.removeItem(key);
      } else {
        data = ExpireStorage.removeItem(key);
      }
      return data ? data?.value || data : null;
    } catch (error) {
      console.error('Error retrieving data from cache:', error);
      return null;
    }
  };

  static fluseAllData = () => {
    ExpireStorage.removeAllItems();
    SecureExpireStorage.removeAllItems();
  };

  static removeOnlyListItemsFromStorage = (removeKeyList = []) => {
    try {
      if (!Array.isArray(removeKeyList) || removeKeyList.length === 0) {
        return;
      }

      removeKeyList.forEach(key => {
        if (SecureStorageKeys.includes(key)) {
          SecureExpireStorage.removeItem(key);
        } else {
          ExpireStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error('Error removing only list items:', error);
    }
  };

  static removePersistedState = (dispatch, navigator, store) => {
    persistStore(store)
      .purge()
      .then(() => persistStore(store).flush())
      .then(() => persistStore(store).pause())
      .then(() => {
        dispatch(clearMyAccountQuestion());
        dispatch(clearLoginReducer());
        dispatch(clearJourneyQuestion());
        navigator.reset({
          index: 0,
          routes: [{name: RouteKeys.LOGIN}],
        });
      })
      .catch(error => {
        console.error('Error purging persisted state:', error);
        // Handle error gracefully
      });
  };

  static validateLogoutRedirection = (dispatch, navigator, store) => {
    try {
      ExpireStorage.removeAllItemsExcluding([
        StorageKeys.HOMEJSON_DATA,
        StorageKeys.DEVICE_UUID,
        StorageKeys.APPS_FLYER_ID,
        StorageKeys.VISIT_ID,
      ]);
      SecureExpireStorage.removeAllItemsExcluding([StorageKeys.AUTHORIZATION]);
      StorageUtils.removePersistedState(dispatch, navigator, store);
    } catch (error) {
      console.error('Error retrieving data from cache:', error);
      return null;
    }
  };

  static setDataFromUserCredentialToQuestionContainerHanlder = (
    dispatch,
    userCredential,
  ) => {
    try {
      let prefilledPersonalDataForJourney = {
        dateOfBirth: userCredential?.dateOfBirth?.value,
        email: userCredential?.primaryEmail?.value,
        homeCountry:
          Nationality_NAME_IMAGE_ID[userCredential?.nationality?.value],
        name: userCredential?.name?.value,
        // phoneNumber: userCredential?.primaryMobileNumber?.value,
      };
      const data = StorageUtils.getDataFromStorage(
        StorageKeys.IS_PRE_FILLED_PERSONAL_DATA_FOR_JOURNEY,
      );

      if (data === null && dispatch) {
        dispatch(indivisuallScreenQuetion(prefilledPersonalDataForJourney));
        StorageUtils.saveDataToStorage(
          StorageKeys.IS_PRE_FILLED_PERSONAL_DATA_FOR_JOURNEY,
          true,
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  static getCountryProductId() {
    let countryProductId = 17;
    try {
      let data = ExpireStorage.getItem(StorageKeys.COUNTRYPRODUCT_ID);
      if (data) {
        countryProductId = data;
      }
      return countryProductId?.value || countryProductId;
    } catch (error) {
      console.log(error);
    }
  }

  static getDataFromObjectForComparing(key, value) {
    if (!ValidationUtils.checkValueExists(value)) {
      return null;
    }
    let data = null;
    if (value?.length && Array.isArray(value)) {
      data = value?.map(val => val?.id || val);
    } else if (
      value &&
      Object.prototype.toString.call(value) === '[object Object]'
    ) {
      if (
        FormPrefillUtils.checkStringEndsWith(key) &&
        ValidationUtils.checkValueExists(value.value)
      ) {
        data = value.value;
      } else if (ValidationUtils.checkValueExists(value.id)) {
        data = value.id;
      }
    } else if (ValidationUtils.checkValueExists(value)) {
      data = value;
    }
    return data;
  }
}
