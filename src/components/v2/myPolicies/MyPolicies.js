import React from 'react';
import GenericPage from '../shared/components/GenericPage';
import {usePoliciesConfiguration} from './config/policiesConfig';
import Strings from '../../../utilities/Strings';

const MyPolicies = () => {
  const config = usePoliciesConfiguration();

  return (
    <GenericPage
      pageName={Strings.MY_POLICIES}
      title={Strings.YOUR_POLICIES}
      subtitle={Strings.POLICIES_SUBTITLE}
      type={Strings.POLICIES}
      dataHook={config.dataHook}
      filterHook={config.filterHook}
      navigationHook={config.navigationHook}
      tabs={config.tabs}
      renderItem={config.renderItem}
      keyExtractor={config.keyExtractor}
      EmptyComponent={config.EmptyComponent}
    />
  );
};

export default React.memo(MyPolicies);
