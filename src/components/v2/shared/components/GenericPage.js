import React, {useEffect} from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {WebEngageManager} from '../../../../config/analytics/WebEngageManager';
import getColors from '../../../../utilities/Color';

// Shared components
import PageHeader from './PageHeader';
import TabsContainer from './TabsContainer';
import GenericList from './GenericList';

const GenericPage = ({
  // Page configuration
  pageName,
  title,
  subtitle,
  type = 'policies', // 'policies', 'queries', or 'payments'
  showBackButton = false, // Show back button in header
  onBackPress, // Optional custom back handler

  // Data hooks
  dataHook,
  filterHook,
  navigationHook,

  // Components
  tabs,
  renderItem,
  keyExtractor,
  EmptyComponent,
  ErrorComponent,
  FloatingActionButton,
  ListHeaderComponent,
  ListFooterComponent,

  // Styling
  styleOverrides = {},
}) => {
  const Colors = getColors();
  const navigation = useNavigation();

  const containerStyles = {
    safeArea: {backgroundColor: Colors.WHITE, flex: 1},
    mainContainer: {backgroundColor:Colors.WHITE, flex: 1},
  };

  // Use the provided hooks
  const {
    isLoader,
    refreshing,
    refreshHandler,
    globalState,
    data,
  } = dataHook;

  const { filteredData } = filterHook;

  const {
    selectedTab,
    getBadgeCount,
    tabHandler,
    availableTabs,
  } = filterHook;

  const navigationHandlers = navigationHook;

  // Analytics tracking
  useEffect(() => {
    const webEngageManager = WebEngageManager();
    webEngageManager.PageView({
      'Page Name': pageName,
    });
  }, [pageName]);
  // Remove error state check - always show the main content
  // Error states will be handled by EmptyComponent instead

  return (
      <View style={containerStyles.mainContainer}>
        <PageHeader
          title={title}
          subtitle={subtitle}
          onBackPress={showBackButton ? (onBackPress || (() => navigation.goBack())) : undefined}
          styleOverrides={styleOverrides.header}
        />

        {tabs && !isLoader && data?.length > 0 && (
          <TabsContainer
            tabs={availableTabs || tabs}
            selectedTab={selectedTab}
            onTabPress={tabHandler}
            showBadge={true}
            getBadgeCount={getBadgeCount}
            variant="underline"
            styleOverrides={styleOverrides.tabs}
          />
        )}

        <GenericList
          data={filteredData}
          selectedTab={selectedTab}
          allData={data}
          isLoader={isLoader}
          refreshing={refreshing}
          onRefresh={() => refreshHandler({isHardRefreshTriggered: true})}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          EmptyComponent={EmptyComponent}
          ListHeaderComponent={ListHeaderComponent}
          ListFooterComponent={ListFooterComponent}
          globalState={globalState}
          type={type}
          styleOverrides={styleOverrides.list}
        />

        {FloatingActionButton && (
          <FloatingActionButton {...navigationHandlers} />
        )}
      </View>
  );
};

export default GenericPage;
