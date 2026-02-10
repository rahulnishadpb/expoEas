import React, {useCallback, useEffect, useMemo, useState, useRef} from 'react';
import {FlatList, Linking, StatusBar, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useIsFocused, useNavigation} from '@react-navigation/native';

import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import {WebEngageManager} from '../../../config/analytics/WebEngageManager';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../utilities/StorageUtils';
import store from '../../../../store';
import styles from './MyAccountStyle';
import {clearCache} from '../../../actions/CacheObject';
import {getUserProfileData} from '../home/api/homeApiCall';
import {
  HeaderSection,
  UserDetailsSection,
  MenuItem,
  LogoutButton,
  FooterSection,
} from './components';
import {ITEM_TYPES, MENU_ROUTES} from './constants';
import Loader from '../../../common/v2/loader/Loader';

const MyAccount = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const isFirstMount = useRef(true);

  const [userCredential, setUserCredential] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Handle logout
  const handleLogout = useCallback(() => {
    try {
      WebEngageManager()?.Logout();
      StorageUtils.validateLogoutRedirection(dispatch, navigation, store);
      clearCache();
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }, [dispatch, navigation]);

  // Fetch user data
  const fetchUserData = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await getUserProfileData();
      setUserCredential(response);
    } catch (error) {
      console.error('Error fetching user data:', error);
      handleLogout();
    } finally {
      setIsLoading(false);
    }
  }, [handleLogout]);

  // Handle screen focus - login check & refresh
  useEffect(() => {
    if (!isFocused) return;
    // First mount - fetch data
    if (isFirstMount.current) {
      isFirstMount.current = false;
      fetchUserData();
      return;
    }

    // Check for refresh flag
    const shouldRefresh = StorageUtils.getDataFromStorage(StorageKeys.REFRESH_PROFILE);
    if (shouldRefresh) {
      fetchUserData();
      StorageUtils.removeDataFromStorage(StorageKeys.REFRESH_PROFILE);
    }
  }, [isFocused, fetchUserData]);

  // Analytics - WebEngage page view (once)
  useEffect(() => {
    WebEngageManager().PageView({'Page Name': 'Profile'});
  }, []);

  // Analytics - user credential tracking
  useEffect(() => {
    if (userCredential) {
      AnalyticsManagerV2()
        .then(res => res.MyAccountClickHome({...userCredential}))
        .catch(console.error);
    }
  }, [userCredential]);

  // Navigation handlers
  const handleNavigate = useCallback(path => navigation.navigate(path), [navigation]);
  const handleProfilePress = useCallback(() => navigation.navigate(RouteKeys.MY_PROFILE), [navigation]);
  const handleAboutPress = useCallback(() => navigation.navigate(RouteKeys.ABOUT_US), [navigation]);
  const handleLegalPress = useCallback(() => {
    Linking.openURL('https://www.policybazaar.ae/legal-and-admin-policies/');
  }, []);

  // Build list data
  const listData = useMemo(() => {
    const data = [
      {type: ITEM_TYPES.HEADER, id: 'header', userCredential},
      {type: ITEM_TYPES.USER_DETAILS, id: 'userDetails', userCredential},
    ];

    if (userCredential) {
      MENU_ROUTES.forEach(menuRoute => {
        data.push({type: ITEM_TYPES.MENU, ...menuRoute});
      });
    }

    data.push({type: ITEM_TYPES.LOGOUT, id: 'logout'});
    data.push({type: ITEM_TYPES.FOOTER, id: 'footer'});

    return data;
  }, [userCredential]);

  // Render list item
  const renderItem = useCallback(
    ({item}) => {
      switch (item.type) {
        case ITEM_TYPES.HEADER:
          return <HeaderSection userCredential={item.userCredential} onProfilePress={handleProfilePress} />;
        case ITEM_TYPES.USER_DETAILS:
          return <UserDetailsSection userCredential={item.userCredential} />;
        case ITEM_TYPES.MENU:
          return <MenuItem item={item} onPress={handleNavigate} />;
        case ITEM_TYPES.LOGOUT:
          return (
            <View style={styles.menuSection}>
              <LogoutButton onPress={handleLogout} />
            </View>
          );
        case ITEM_TYPES.FOOTER:
          return <FooterSection onAboutPress={handleAboutPress} onLegalPress={handleLegalPress} />;
        default:
          return null;
      }
    },
    [handleLogout, handleProfilePress, handleNavigate, handleAboutPress, handleLegalPress],
  );

  const keyExtractor = useCallback(item => item.id, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {isLoading && !userCredential ? (
        <Loader />
      ) : (
        <FlatList
          data={listData}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews
          maxToRenderPerBatch={10}
          windowSize={5}
        />
      )}
    </View>
  );
};

export default React.memo(MyAccount);
