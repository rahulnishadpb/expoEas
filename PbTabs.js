import React, {useCallback, useMemo, useState} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SvgUri} from 'react-native-svg';
import getColors from './src/utilities/Color';
import {TabKeys} from './src/utilities/keys/RouteKeys';
import HomeV2 from './src/components/v2/home/HomeV2';
import MyPolicies from './src/components/v2/myPolicies/MyPolicies';
import Queries from './src/components/v2/queries/Queries';
import MyAccount from './src/components/v2/myAccount/MyAccount';
import StorageUtils from './src/utilities/StorageUtils';
import StorageKeys from './src/utilities/keys/StorageKeys';
import LoginRequiredPopup from './src/components/v2/login/LoginRequiredPopup';

const Tab = createBottomTabNavigator();

const TAB_CONFIG = [
  {
    key: TabKeys.HOME,
    component: HomeV2,
    title: 'Home',
    iconUrl: 'https://cdn.policybazaar.ae/pbuae/images/home-mobile-app.svg',
    iconActiveUrl: 'https://cdn.policybazaar.ae/pbuae/images/home-active-tab-mobile-app.svg',
  },
  {
    key: TabKeys.POLICIES,
    component: MyPolicies,
    title: 'Policies',
    iconUrl: 'https://cdn.policybazaar.ae/pbuae/images/policies-mobile-app.svg',
    iconActiveUrl: 'https://cdn.policybazaar.ae/pbuae/images/policies-mobile-app-active.svg',
  },
  {
    key: TabKeys.QUERIES,
    component: Queries,
    title: 'Support',
    iconUrl: 'https://cdn.policybazaar.ae/pbuae/images/queries-mobile-app.svg',
    iconActiveUrl: 'https://cdn.policybazaar.ae/pbuae/images/queries-mobile-app-active.svg',
  },
  {
    key: TabKeys.ACCOUNT,
    component: MyAccount,
    title: 'Account',
    iconUrl: 'https://cdn.policybazaar.ae/pbuae/images/account-mobile-app.svg',
    iconActiveUrl: 'https://cdn.policybazaar.ae/pbuae/images/account-mobile-app-active.svg',
  },
];

const ICON_SIZE = 25;

const TabIcon = ({focused, iconUrl, iconActiveUrl}) => (
  <SvgUri uri={focused ? iconActiveUrl : iconUrl} width={ICON_SIZE} height={ICON_SIZE} />
);

const PbTabs = ({route}) => {
  const [showLoginRequiredPopup, setShowLoginRequiredPopup] = useState(false);
  const Colors = useMemo(() => getColors(), []);
  const activeTab = route?.params?.activeTab;

  // Check login status
  const checkLoginStatus = useCallback(() => {
    const userCredentialRes = StorageUtils.getDataFromStorage(StorageKeys.USER_CREDENTIAL);
    return !!userCredentialRes;
  }, []);

  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      tabBarShowLabel: true,
      tabBarActiveTintColor: Colors.BLUE_D1,
      tabBarInactiveTintColor: Colors.GRAY1,
      tabBarStyle: {
        height: 60,
        paddingBottom: 5,
        paddingTop: 5,
        borderTopWidth: 0,
      },
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '600',
      },
    }),
    [Colors],
  );

  const containerStyle = useMemo(() => ({flex: 1, backgroundColor: Colors.WHITE}), [Colors]);

  return (
    <SafeAreaView style={containerStyle}>
      <Tab.Navigator initialRouteName={activeTab} screenOptions={screenOptions}>
        {TAB_CONFIG.map(({key, component, title, iconUrl, iconActiveUrl}) => (
          <Tab.Screen
            key={key}
            name={key}
            component={component}
            options={{
              title,
              tabBarIcon: ({focused}) => (
                <TabIcon focused={focused} iconUrl={iconUrl} iconActiveUrl={iconActiveUrl} />
              ),
            }}
            listeners={{
              tabPress: e => {
                if (!checkLoginStatus()) {
                  e.preventDefault();
                  setShowLoginRequiredPopup(true);
                }
              },
            }}
          />
        ))}
      </Tab.Navigator>
      {showLoginRequiredPopup ? <LoginRequiredPopup visible={showLoginRequiredPopup} onClose={() => setShowLoginRequiredPopup(false)} /> : null}
    </SafeAreaView>
  );
};

export default PbTabs;