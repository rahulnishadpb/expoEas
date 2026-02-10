import React from 'react';
import TabsContainer from '../../shared/components/TabsContainer';

/**
 * Profile-specific tabs component
 * Uses the global TabsContainer with profile styling
 */
const ProfileTabs = ({tabs, selectedTab, onTabPress}) => {
  return (
    <TabsContainer
      tabs={tabs}
      selectedTab={selectedTab}
      onTabPress={onTabPress}
      variant="underline"
      showBadge={false}
    />
  );
};

export default ProfileTabs;
