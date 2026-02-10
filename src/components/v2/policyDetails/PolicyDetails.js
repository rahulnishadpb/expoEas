import React, {useMemo, useCallback} from 'react';
import {ScrollView, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import createstyle from './style';
import getColors from '../../../utilities/Color';
import {usePolicyDetailsConfiguration} from './config/policyDetailsConfig';
import {useAccordionSections} from './hooks/useAccordionSections';
import {
  getCategoryTag,
  getProductType,
  TRACK_STATUS_ITEMS,
  getActiveTrackStatusCount,
} from './utils/policyDetailsUtils';
import {LoadingAndErrorStates} from './components/LoadingAndErrorStates';
import {PolicyCard} from './components/PolicyCard';
import {TrackStatus} from './components/TrackStatus';
import {AccordionSections} from './components/AccordionSections';
import HeaderBackAndTitle from '../header/HeaderBackAndTitle';
import Strings from '../../../utilities/Strings';

const PolicyDetails = ({route}) => {
  const style = useMemo(() => createstyle(), []);
  const Colors = useMemo(() => getColors(), []);

  // Extract route params
  const {policyEndDate, countryProductId} = route.params || {};

  // Configuration hook - for generic data management
  const configHook = usePolicyDetailsConfiguration(route.params);
  const {
    isError,
    errorMsg,
    isLoader,
    detailData: policyDetailsData,
    isOfflineDataAvailable: isOfflineDataAvailable,
  } = configHook.dataHook;
  const {getSignedUrlHandler, isSignedLoader, navigator} = configHook;

  // Accordion state management
  const {expandedSections, toggleAccordionSection} = useAccordionSections();

  // Computed values
  const safeAreaStyle = useMemo(
    () => ({flex: 1, backgroundColor: Colors.WHITE}),
    [Colors.WHITE],
  );
  
  const paymentItemStyle = useMemo(() => ({width: '45%'}), []);
  
  const categoryLabel = useMemo(
    () => getProductType(countryProductId),
    [countryProductId],
  );
  
  const categoryTag = useMemo(
    () => getCategoryTag(categoryLabel, policyDetailsData),
    [categoryLabel, policyDetailsData],
  );
  
  const activeTrackStatusCount = useMemo(
    () => getActiveTrackStatusCount(policyDetailsData),
    [policyDetailsData],
  );

  // Navigation handlers
  const handleBackPress = useCallback(() => {
    navigator.goBack();
  }, [navigator]);

  // Check if we should show loading/error states
  const shouldShowLoadingOrError = 
    isSignedLoader || 
    isLoader || 
    !isOfflineDataAvailable || 
    isError || 
    !policyDetailsData;

  // Early return for loading/error states
  if (shouldShowLoadingOrError) {
    return (
      <LoadingAndErrorStates
        isSignedLoader={isSignedLoader}
        isLoader={isLoader}
        isOfflineDataAvailable={isOfflineDataAvailable}
        isError={isError}
        errorMsg={errorMsg}
        style={style}
      />
    );
  }

  return (
    <SafeAreaView style={safeAreaStyle}>
      <View style={style.policyDetailsContainer}>
        <HeaderBackAndTitle 
          title={Strings.POLICY_DETAILS} 
          onBackPress={handleBackPress} 
        />
        <ScrollView
          indicatorStyle="black"
          style={style.scrollContainer}>
          <PolicyCard
            policyDetailsData={policyDetailsData}
            categoryTag={categoryTag}
            policyEndDate={policyEndDate}
          />
          <TrackStatus
            items={TRACK_STATUS_ITEMS}
            activeCount={activeTrackStatusCount}
          />
          <AccordionSections
            policyDetailsData={policyDetailsData}
            expandedSections={expandedSections}
            toggleAccordionSection={toggleAccordionSection}
            getSignedUrlHandler={getSignedUrlHandler}
            navigator={navigator}
            style={style}
            paymentItemStyle={paymentItemStyle}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default PolicyDetails;
