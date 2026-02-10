import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import createStyles from './style';
import ProfileTabs from './components/ProfileTabs';
import ProfileForm from './ProfileForm';
import ContactDetailsForm from './components/ContactDetailsForm/ContactDetailsForm';
import ContactSettingsForm from './components/ContactSettingsForm/ContactSettingsForm';
import { profileTabs } from './ProfileJson';
import { ProfileProvider, useProfileContext } from './context/ProfileContext';
import Loader from '../../../common/v2/loader/Loader';
import PageHeader from '../shared/components/PageHeader';
import Strings from '../../../utilities/Strings';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';

// Tab types constants
const TAB_TYPES = {
  PERSONAL_DETAILS: 'PERSONAL_DETAILS',
  CONTACT_DETAILS: 'CONTACT_DETAILS',
  CONTACT_SETTINGS: 'CONTACT_SETTINGS',
};

// Inner component that uses the context
const ProfileContent = () => {
  const style = useMemo(() => createStyles(), []);
  const navigation = useNavigation();

  // Use profile context for shared state
  const { loading, profileData, clearMessages, fetchProfile } = useProfileContext();
  const [selectedTab, setSelectedTab] = useState(profileTabs[0]);

  const handleGoBack = useCallback(() => {
    StorageUtils.saveDataToStorage(
      StorageKeys.REFRESH_PROFILE,
      true,
    );
    navigation.goBack();
  }, [navigation]);

  // Initial fetch
  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleTabChange = useCallback(
    tab => {
      clearMessages();
      setSelectedTab(tab);
    },
    [clearMessages],
  );

  // Get style for tab visibility - keeps components mounted but hidden
  const getTabStyle = useCallback(
    tabType => {
      const isActive = selectedTab?.type === tabType;
      return isActive
        ? { flex: 1 }
        : { position: 'absolute', opacity: 0, pointerEvents: 'none', height: 0 };
    },
    [selectedTab],
  );

  // Render all forms but show only the active one
  const renderForms = useCallback(() => {
    return (
      <>
        <View style={getTabStyle(TAB_TYPES.PERSONAL_DETAILS)}>
          <ProfileForm selectedTab={profileTabs[0]} />
        </View>
        <View style={getTabStyle(TAB_TYPES.CONTACT_DETAILS)}>
          <ContactDetailsForm selectedTab={profileTabs[1]} />
        </View>
        <View style={getTabStyle(TAB_TYPES.CONTACT_SETTINGS)}>
          <ContactSettingsForm selectedTab={profileTabs[2]} />
        </View>
      </>
    );
  }, [getTabStyle]);

  const isInitialLoading = !profileData;
  const isSaving = loading && profileData;

  return (
    <SafeAreaView style={style.safeArea} edges={['top']}>
      <View style={style.mainContainer}>
        <PageHeader
          title={Strings.PROFILE_TITLE}
          subtitle={Strings.PROFILE_SUBTITLE}
          showBackArrow={true}
          onBackPress={handleGoBack}
          styleOverrides={{
            container: {
              padding: 18,
            },
          }}
        />

        {isInitialLoading ? (
          <Loader />
        ) : (
          <>
            <ProfileTabs
              tabs={profileTabs}
              selectedTab={selectedTab}
              onTabPress={handleTabChange}
            />
            {renderForms()}
          </>
        )}

        {isSaving && <Loader overlay />}
      </View>
    </SafeAreaView>
  );
};

// Main component that provides the context
const ProfileV2 = () => {
  return (
    <ProfileProvider>
      <ProfileContent />
    </ProfileProvider>
  );
};

export default ProfileV2;
