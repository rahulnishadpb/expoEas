import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, ScrollView, StatusBar, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { RefreshControl } from 'react-native-gesture-handler';
import { getCampaignList, getHomePageJson, getRecentSearch } from '../home/api/homeApiCall';
import { homeJsonDataLocal } from '../home/homeConfig';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import Strings from '../../../utilities/Strings';
import { My_Account_Profile_Url } from '../../../utilities/Url';
import { enquiry } from '../quetionContainer/api/quetionApiCall';
import { quoteScreenQuestion } from '../../../../Reducer';
import { AnalyticsManagerV2 } from '../../../config/analytics/AnalyticsManagerV2';
import { WebEngageManager } from '../../../config/analytics/WebEngageManager';
import CustomRefreshText from '../../../common/customRefresh/CustomeRefresh';
import PreHomeLoader from '../preHomeLoader/PreHomeLoader';
import TalkToExpertFloatingBtn from '../../v2/talkToExpert/TalkToExpertFloatingBtn';
import FilteredRecentSearch from '../filteredRecentSearch/FilteredRecentSearch';
// V2 Components
import HeaderV2 from './components/HeaderV2/HeaderV2';
import TopBannerV2 from './components/TopBannerV2/TopBannerV2';
import ProductCardContainer from './components/ProductCardContainer/ProductCardContainer';
import ContinueFromWhereYouLeftV2 from './components/ContinueFromWhereYouLeftV2/ContinueFromWhereYouLeftV2';
import CustomerFeedbackV2 from './components/CustomerFeedbackV2/CustomerFeedbackV2';
import OurPartnersV2 from './components/OurPartnersV2/OurPartnersV2';
import WhyChooseUsV2Static from './components/WhyChooseUsV2Static/WhyChooseUsV2Static';
import StepsHomeBannerContainer from '../stepsTracking/homeBanner/StepsHomeBannerContainer';

import createStyles from './styleV2';
import {
  cardTypeReducer,
  filteredRecentSearchReducer,
  fullScreenModalReducer,
} from '../home/Reducer';
import { AuthService } from './services/AuthService';
import store from '../../../../store';

const HomeV2 = ({ route }) => {
  const [isScrolling, setIsScrolling] = useState(false);
  const [recentDataHome, setRecentDataHome] = useState([]);
  const [groupedRecentSearches, setGroupedRecentSearches] = useState({});
  const [filteredCountryProductId, setFilteredCountryProductId] =
    useState(null);
  const [jsonData, setJsonData] = useState(null);
  const [userCredential, setUserCredential] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecentSearchLoading, setIsRecentSearchLoading] = useState(true); // Set to true initially to show loader
  const [refreshing, setRefreshing] = useState(false);
  const [draggingText, setDraggingText] = useState('Refreshing...');
  const [campaignDetails, setCampaignDeatils] = useState([]);

  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const homeState = useSelector(state => state.home);
  const { isHalfScreenModal, filteredRecentSearch } = homeState;
  const style = useMemo(() => createStyles(), []);
  const bottomSheetRef = useRef();

  // WebEngage PageView
  useEffect(() => {
    const webEngageManager = WebEngageManager();
    webEngageManager.PageView({
      'Page Name': 'Home',
    });
  }, []);

  // Back handler
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => false,
    );
    return () => backHandler.remove();
  }, []);

  // Fetch user data and reset state
  useEffect(() => {
    if (isFocused) {
      AuthService.checkAndHandleLogout(dispatch, navigation, store);
      getUserData();
      dispatch(quoteScreenQuestion({ enquiries: null, quotes: null }));
    }
    StorageUtils.removeDataFromStorage(StorageKeys.NEXTENQUIRY_ID);
    StorageUtils.saveDataToStorage(StorageKeys.ISLANDINGPOPUP_CLOSED, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused, dispatch]);

  // Analytics on user credential update
  useEffect(() => {
    if (userCredential && isFocused) {
      StorageUtils.setDataFromUserCredentialToQuestionContainerHanlder(
        dispatch,
        userCredential,
      );
      AnalyticsManagerV2().then(res => {
        res.HomeScreenView({
          utm_source: 'NA',
          utm_medium: 'NA',
          utm_campaign: 'NA',
        });
      });
    }
  }, [userCredential, isFocused, dispatch]);

  // Fetch and group recent searches
  useEffect(() => {
    (async () => {
      if (isFocused) {
        await fetchAndGroupRecentSearches();
      }
    })();
  }, [isFocused, dispatch]);

  // Full screen modal handler
  useEffect(() => {
    if (route?.params?.isFullScreenModalVisible && isFocused) {
      dispatch(fullScreenModalReducer(true));
      dispatch(filteredRecentSearchReducer(undefined));
      dispatch(cardTypeReducer('Your Recent Searches'));
    }
  }, [isFocused, dispatch, route?.params?.isFullScreenModalVisible]);

  // Fetch home page JSON
  useEffect(() => {
    async function fun() {
      try {
        if (isFocused) {
          await getHomePageJsonHandler();
          await fetchLiveCampaign();
        }
      } catch (error) {
        console.log(error);
      }
    }
    fun();
  }, [isFocused, dispatch]);

  const fetchAndGroupRecentSearches = async () => {
    try {
      setIsRecentSearchLoading(true);
      const response = await getRecentSearch();
      const recentSearchList = Array.isArray(response)
        ? response
        : response?.data || response?.recentSearches || response || [];

      if (!Array.isArray(recentSearchList)) {
        console.warn('getRecentSearch did not return an array:', response);
        setGroupedRecentSearches({});
        setRecentDataHome([]);
        return;
      }

      const groupedSearches = recentSearchList.reduce(
        (groupMap, searchItem) => {
          const { countryProductId } = searchItem;
          if (!groupMap[countryProductId]) {
            groupMap[countryProductId] = { count: 0, items: [], productName: '' };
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
      if (groupedSearches) {
        const groupedSearchArray = Object.values(groupedSearches);
        setGroupedRecentSearches(groupedSearches);
        setRecentDataHome(groupedSearchArray);
      }
    } catch (error) {
      console.error('Failed to fetch recent searches:', error);
      setGroupedRecentSearches({});
      setRecentDataHome([]);
    } finally {
      setIsRecentSearchLoading(false);
    }
  };

  const getHomePageJsonHandler = async (isHardRefresh = false) => {
    let finalJsonData = null;
    try {
      const cachedData = StorageUtils.getDataFromStorage(
        StorageKeys.HOMEJSON_DATA,
      );
      if (cachedData && !isHardRefresh) {
        finalJsonData = cachedData;
        setJsonData(cachedData);
      } else {
        // setIsError(false);
        setIsLoading(true);
        setRefreshing(true);
        // const res = await getHomePageJson(); // Comeent this line for local Json
        const res = homeJsonDataLocal; // Comment this line for API Json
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
      console.log(error);
      console.error('API Timeout or Error:', error?.message);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
      if (!finalJsonData) {
        const cachedData = StorageUtils.getDataFromStorage(
          StorageKeys.HOMEJSON_DATA,
        );
        if (cachedData) {
          setJsonData(cachedData);
        } else {
          setJsonData(homeJsonDataLocal.jsonData);
        }
      }
    }
  };

  const refreshHandler = async ({ isHardRefreshTriggered = false }) => {
    if (isHardRefreshTriggered) {
      setDraggingText('Refreshing...');
      setRefreshing(true);
    }
    await getHomePageJsonHandler(isHardRefreshTriggered);
    await fetchAndGroupRecentSearches();
    await getUserData(false);
  };

  const fetchLiveCampaign = async () => {
    try {
      const res = await getCampaignList(true);
      if (res?.data) {
        setCampaignDeatils(res?.data)
      }
    } catch (error) {
      console.error('Error fetching campaign details:', error);
    }
  }

  const getUserData = async (fromCache = true) => {
    try {
      const storedUserCredential = StorageUtils.getDataFromStorage(
        My_Account_Profile_Url,
      );
      if (fromCache && storedUserCredential) {
        setUserCredential({
          ...userCredential,
          ...storedUserCredential,
        });
        setIsLoading(false);
      } else {
        const res = await enquiry('GET', My_Account_Profile_Url);
        const storedCredential = StorageUtils.getDataFromStorage(
          StorageKeys.USER_CREDENTIAL,
        );
        setUserCredential({
          ...userCredential,
          ...res,
          ...storedCredential,
        });
        StorageUtils.saveDataToStorage(My_Account_Profile_Url, res, 5);
        setIsLoading(false);
      }
    } catch (err) {
      setIsLoading(false);
      return console.log(err);
    }
  };

  const filteredHandleRecentSearch = useCallback(countryProductId => {
    setFilteredCountryProductId(countryProductId);
  }, []);

  const navigateHandler = useCallback(
    (path, options = {}) => {
      navigation.navigate(path, options);
      filteredHandleRecentSearch(null);
    },
    [navigation, filteredHandleRecentSearch],
  );

  // Prepare sections data for FlatList
  const sectionsData = useMemo(() => {
    if (!jsonData?.data) {
      return [];
    }
    const sections = [];
    jsonData.data.forEach((section, index) => {
      sections.push({ ...section, sectionIndex: index });
      if (
        section.type === 'INSURANCE' &&
        (isRecentSearchLoading || (recentDataHome && recentDataHome.length > 0))
      ) {
        sections.push({
          type: 'CONTINUE_FROM_WHERE_YOU_LEFT',
          label: 'Continue from where \n you Left !',
          sectionIndex: index + 0.5,
        });
      }
    });
    return sections;
  }, [jsonData, recentDataHome, isRecentSearchLoading]);

  // Render section item
  const renderSection = (item, index) => {
    switch (item.type) {
      case 'ADS_BANNER':
        return (
          <TopBannerV2
            key={`${item.type}-${index}`}
            content={item?.content}
            cardTypehandler={cardType => {
              dispatch(cardTypeReducer(cardType));
            }}
          />
        );

      case 'INSURANCE':
        return (
          <ProductCardContainer
            key={`${item.type}-${index}`}
            label={item.label}
            content={item.content}
            navigateHandler={navigateHandler}
          />
        );

      case 'CONTINUE_FROM_WHERE_YOU_LEFT':
        return (
          <ContinueFromWhereYouLeftV2
            key={`${item.type}-${index}`}
            label={item.label}
            recentData={recentDataHome}
            filteredHandleRecentSearch={filteredHandleRecentSearch}
            navigateHandler={navigateHandler}
            bottomSheetRef={bottomSheetRef}
            isLoading={isRecentSearchLoading}
          />
        );
      case 'REVIEWS':
        return (
          <View key={`${item.type}-${index}`}>
            <StepsHomeBannerContainer
              campaignDetails={campaignDetails}
              setIsLoading={setIsLoading}
            />
            <CustomerFeedbackV2
              rating={homeJsonDataLocal?.jsonData?.googleReview?.rating}
              reviews={homeJsonDataLocal?.jsonData?.testimonials}
            />
          </View>
        );

      case 'PARTNERS':
        return (
          <OurPartnersV2
            key={`${item.type}-${index}`}
            insurencesPartner={
              homeJsonDataLocal?.jsonData?.insurePartner?.content
            }
          />
        );

      default:
        return null;
    }
  };

  const renderFooter = () => {
    return <WhyChooseUsV2Static />;
  };

  const isFinalLoaderVisible = isLoading && !refreshing;

  return (
    <View style={style.homeMainContainer}>
      <StatusBar backgroundColor="#FFFFFF" />
      {isFinalLoaderVisible && <PreHomeLoader />}
      { jsonData && (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            onMomentumScrollBegin={() => setIsScrolling(true)}
            onMomentumScrollEnd={() => setIsScrolling(false)}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() =>
                  refreshHandler({
                    isHardRefreshTriggered: true,
                  })
                }
              />
            }
          >
            {/* Header */}
            <View style={style.homeThemeSection}>
              <HeaderV2 homeJsonData={homeJsonDataLocal} />
              <Text style={style.homeUserName}>
                {Strings.WELCOME}
                {userCredential?.name?.value &&
                  `, ${userCredential?.name?.value.charAt(0).toUpperCase() +
                  userCredential?.name?.value.slice(1)
                  }`}
              </Text>
            </View>

            {/* Sections */}
            {sectionsData.map((item, index) => renderSection(item, index))}

            {/* Footer */}
            {renderFooter()}
          </ScrollView>
          {refreshing && (
            <CustomRefreshText
              refreshing={refreshing}
              refreshingText={draggingText}
            />
          )}
          <TalkToExpertFloatingBtn isScrolling={isScrolling} />
          <FilteredRecentSearch
            groupedRecentSearches={groupedRecentSearches}
            filteredRecentSearch={filteredRecentSearch}
            isHalfScreenModal={isHalfScreenModal}
            recentDataHome={recentDataHome}
            filteredHandleRecentSearch={filteredHandleRecentSearch}
            filteredCountryProductId={filteredCountryProductId}
            navigateHandler={navigateHandler}
            bottomSheetRef={bottomSheetRef}
          />
        </>
      )}
    </View>
  );
};

export default HomeV2;
