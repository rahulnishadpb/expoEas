import {
  FirebaseCollections,
  FirebaseConfigKeys,
  FirebaseDocuments,
} from '../../../../utilities/Constants';
import {My_Account_Profile_Url} from '../../../../utilities/Url';
import {getCampaignList, getHomePageJson, getRecentSearch} from '../api/homeApiCall';
import { enquiry } from '../../quetionContainer/api/quetionApiCall';
import { getFirestore, doc, getDoc } from '@react-native-firebase/firestore';
import {homeJsonDataLocal} from '../homeConfig';
import StorageUtils from '../../../../utilities/StorageUtils';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import AppDeviceInfo from '../../../../utilities/deviceInfo/AppDeviceInfo';
import AppUtils from '../../../../utilities/AppUtils';
import {AnalyticsManagerV2} from '../../../../config/analytics/AnalyticsManagerV2';
import {indivisuallScreenQuetion} from '../../quetionContainer/Reducer';

export class HomeDataService {
  static async initializeHomeData(dispatch, setJsonData, setGroupedRecentSearches, setRecentDataHome, setUserCredential, userCredential, setCampaignDeatils, setRunCampaign, runCampaign) {
    try {
      // Execute all initial API calls in parallel
      const [homePageResult, recentSearchResult, userDataResult, firebaseConfigResult, campaignDetails] = await Promise.allSettled([
        this.getHomePageJsonHandler(false, setJsonData),
        this.fetchAndGroupRecentSearches(setGroupedRecentSearches, setRecentDataHome),
        this.getUserData(true, setUserCredential, userCredential),
        this.fetchFirebaseForceUpdateConfig(userCredential, setRunCampaign, setCampaignDeatils),
      ]);

      // Handle individual results if needed
      if (homePageResult.status === 'rejected') {
        console.error('Home page data failed:', homePageResult.reason);
      }
      if (recentSearchResult.status === 'rejected') {
        console.error('Recent search data failed:', recentSearchResult.reason);
      }
      if (userDataResult.status === 'rejected') {
        console.error('User data failed:', userDataResult.reason);
      }
      if (firebaseConfigResult.status === 'rejected') {
        console.error('Firebase config failed:', firebaseConfigResult.reason);
      }

      // Set current Index to zero when app restart after kill or home screen appear
      dispatch(
        indivisuallScreenQuetion({
          currentIndex: 0,
          isError: false,
          isSubmitHit: false,
        }),
      );

    } catch (error) {
      console.error('Error in comprehensive initialization:', error);
    }
  }

  /**
   * Fetch and group recent searches
   */
  static async fetchAndGroupRecentSearches(setGroupedRecentSearches, setRecentDataHome) {
    try {
      const recentSearchList = await getRecentSearch();

      const groupedSearches = recentSearchList?.reduce(
        (groupMap, searchItem) => {
          const {countryProductId} = searchItem;

          if (!groupMap[countryProductId]) {
            groupMap[countryProductId] = {count: 0, items: [], productName: ''};
          }

          groupMap[countryProductId].count += 1;
          groupMap[countryProductId].items.push(searchItem);
          if (!groupMap[countryProductId].productName) {
            groupMap[countryProductId].productName = searchItem.productName;
          }

          return groupMap;
        },
        {},
      );
      const groupedSearchArray = Object.values(groupedSearches);
      setGroupedRecentSearches(groupedSearches);
      setRecentDataHome(groupedSearchArray);
    } catch (error) {
      console.error('Failed to fetch recent searches:', error);
      throw error;
    }
  }

  /**
   * Fetch Firebase force update configuration
   */
  static async fetchFirebaseForceUpdateConfig(userCredential, setRunCampaign, setCampaignDeatils) {
    try {
      const db = getFirestore();
      const documentRef = doc(db, FirebaseCollections.APPCONFIGS, FirebaseDocuments.DOCUMENT);
      const documentSnapshot = await getDoc(documentRef);
      if (documentSnapshot.exists()) {
        const dataObject = documentSnapshot?.data();
        if(dataObject.hasOwnProperty(FirebaseConfigKeys.HOME_CAMPAIGN_INFO)){
          const homeComapaignInfo = dataObject[FirebaseConfigKeys.HOME_CAMPAIGN_INFO];
          const runCampaign = homeComapaignInfo?.runCampaign;
          if(runCampaign){
            setRunCampaign(true);
            await this.getCampaignDetails(setCampaignDeatils)
          }
        }
        if (dataObject.hasOwnProperty(FirebaseConfigKeys.FORCE_UPDATE_POPUP)) {
          const forceUpdatePopupInfo = dataObject[FirebaseConfigKeys.FORCE_UPDATE_POPUP];
          const minAppVersionRequired = forceUpdatePopupInfo?.minAppVersion;
          const isForceUpdateRequired = forceUpdatePopupInfo?.forceUpdate;
          const currentAppVersion = AppDeviceInfo.getVersion();
          if (
            AppUtils.compareVersions(
              currentAppVersion,
              minAppVersionRequired,
            ) <= -1
          ) {
            const appUpdateObj = {
              newAppVersion: minAppVersionRequired,
              isForceUpdate: isForceUpdateRequired,
            };
            this.callForceUpdate(appUpdateObj);
            AnalyticsManagerV2()
              .then(res => {
                res.AppUpdate({...userCredential});
              })
              .catch(err => {
                console.log(err, 'err at AppUpdate in home.js');
              });
          }
        }
      } else {
        console.log('Document does not exist');
        return null;
      }
    } catch (error) {
      console.error('Error fetching login config:', error);
      throw error;
    }
  }

  /**
   * Get user data from API or cache
   */
  static async getUserData(fromCache = true, setUserCredential, userCredential, setIsLoading) {
    try {
      const storedUserCredential = StorageUtils.getDataFromStorage(My_Account_Profile_Url);
      if (fromCache && storedUserCredential) {
        setUserCredential({
          ...userCredential,
          ...storedUserCredential,
        });
        setIsLoading && setIsLoading(false);
      } else {
        const res = await enquiry('GET', My_Account_Profile_Url);
        const storedUserCredential = StorageUtils.getDataFromStorage(StorageKeys.USER_CREDENTIAL);
        setUserCredential({
          ...userCredential,
          ...res,
          ...storedUserCredential,
        });
        StorageUtils.saveDataToStorage(My_Account_Profile_Url, res, 5);
        setIsLoading && setIsLoading(false);
      }
    } catch (err) {
      setIsLoading && setIsLoading(false);
      console.log(err);
      throw err;
    }
  }

  /**
   * Handle home page JSON data fetching
   */
  static async getHomePageJsonHandler(isHardRefresh = false, setJsonData, setIsError, setIsLoading, setRefreshing) {
    let finalJsonData = null;
    try {
      // Attempt to fetch cached data first
      const cachedData = StorageUtils.getDataFromStorage(
        StorageKeys.HOMEJSON_DATA,
      );

      if (cachedData && !isHardRefresh) {
        finalJsonData = cachedData;
        setJsonData(cachedData);
      } else {
        setIsError && setIsError(false);
        setIsLoading && setIsLoading(true);
        setRefreshing && setRefreshing(true);
        const res = await getHomePageJson(); // Comment this line for local Json
        // const res = homeJsonDataLocal; // Comment this line for API Json
        if (res.jsonData) {
          const expireInMinutes = 5;
          if (!cachedData || isHardRefresh) {
            finalJsonData = res.jsonData;
            setJsonData(res.jsonData);
          }
          StorageUtils.saveDataToStorage(
            StorageKeys.HOMEJSON_DATA,
            res.jsonData,
            expireInMinutes,
          );
        }
      }
    } catch (error) {
      setIsError && setIsError(true);
      console.error('API Timeout or Error:', error?.message);
      throw error;
    } finally {
      setIsLoading && setIsLoading(false);
      setRefreshing && setRefreshing(false);
      console.log(finalJsonData, 'finalJsonData');
      if (!finalJsonData) {
        await this.retrieveJsonFromCache(setJsonData);
      }
    }
  }

  static async getCampaignDetails(setCampaignDeatils){
    try {
      const res = await getCampaignList();
      if(res?.data){
        setCampaignDeatils(res?.data)
      }
    } catch (error) {
      console.error('Error fetching campaign details:', error);
    }
  }

  /**
   * Retrieve JSON data from cache as fallback
   */
  static async retrieveJsonFromCache(setJsonData) {
    try {
      const cachedData = StorageUtils.getDataFromStorage(
        StorageKeys.HOMEJSON_DATA,
      );
      if (cachedData) {
        setJsonData(cachedData);
      } else {
        setJsonData(homeJsonDataLocal.jsonData);
        const res = await getHomePageJson();
        if (res.jsonData) {
          const expireInMinutes = 5;
          StorageUtils.saveDataToStorage(
            StorageKeys.HOMEJSON_DATA,
            res.jsonData,
            expireInMinutes,
          );
        }
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  /**
   * Handle refresh functionality with parallel API calls
   */
  static async refreshHandler({
    isHardRefreshTriggered = false,
    setDraggingText,
    setRefreshing,
    setJsonData,
    setIsError,
    setIsLoading,
    setGroupedRecentSearches,
    setRecentDataHome,
    setUserCredential,
    userCredential
  }) {
    if (isHardRefreshTriggered) {
      setDraggingText('Refreshing...');
      setRefreshing(true);
    }
    
    try {
      // Execute all API calls in parallel using Promise.all
      await Promise.all([
        this.getHomePageJsonHandler(isHardRefreshTriggered, setJsonData, setIsError, setIsLoading, setRefreshing),
        this.fetchAndGroupRecentSearches(setGroupedRecentSearches, setRecentDataHome),
        this.getUserData(false, setUserCredential, userCredential)
      ]);
    } catch (error) {
      console.error('Error in parallel API calls during refresh:', error);
      // Individual functions already handle their own errors, 
      // but we can add additional error handling here if needed
    }
  }

  /**
   * Call force update dialog
   */
  static callForceUpdate(appForceUpdate) {
    if (appForceUpdate) {
      AppUtils.showforceupdateDialog({
        isUpdateAvailable: true,
        newAppVersion: appForceUpdate.newAppVersion,
        isForceUpdate: appForceUpdate.isForceUpdate,
        title: 'Update Policybazaar?',
        message:
          'Policybazaar recommends that you update to the latest version.',
      });
    }
  }
}
