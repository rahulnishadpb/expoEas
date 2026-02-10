import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Linking,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Loader from '../../../common/v2/loader/Loader.js';
import Configs from '../../../api/Configs.js';
import SelectionProvider from '../selectionButton/PlanSelectionProvider.js';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants.js';
import PolicyWording from './PolicyWording.js';
import ViewQuotation from './ViewQuotation.js';
import QuoteButton from '../term/quoteButton/QuoteButton.js';
import Tabs from './tabs/Tabs.js';
import Details from './details/Details.js';
import ShowInUsd from './details/ShowInUsd.js';
import { callRequest } from '../../v2/quotesV2/api/quoteApiCall.js';
import { useSelector } from 'react-redux';
import HeaderBackAndTitle from '../../v2/header/HeaderBackAndTitle.js';

function PlanDetailList(props) {
  const {
    quote,
    isExternalIp,
  } = props;
  const { countryProductId, enquiryId, refUrl } = useSelector(state => state.quotesReducer);

  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [detailsTabs, setDetailsTabs] = useState(null);

  function getTabs() {
    if (Array.isArray(quote.tabs)) {
      updateTabs(quote.tabs);
    } else if (quote.tabs?.includes('https') || quote.tabsUrl) {
      setIsLoading(true);
      let url = quote.tabs || quote.tabsUrl;

      callRequest(url, 'get', null, refUrl)
      .then((res) => {
        updateTabs(res);
      })
      .catch((e) => console.error('tabs fetch error:', e))
      .finally(() => setIsLoading(false));
    }

    function updateTabs(_tabs = []) {
      _tabs = [..._tabs];
      const showGarageListTab =
        countryProductId === 1 &&
        [2, 3].includes(quote.repairTypeId) &&
        quote?.garageListUrl;
      const showNetworkTab =
        quote?.insurerId !== 98 &&
        ![1969, 1970, 1971, 1972].includes(quote?.planId);
      if ((countryProductId === 3 && showNetworkTab) || showGarageListTab) {
        const networkTab = {
          id: _tabs.length + 1,
          name: countryProductId === 3 ? 'Network List' : 'Garage List',
          content: null,
        };
        _tabs.splice(2, 0, networkTab);
      }
      setDetailsTabs(_tabs);
    }
  }

  useEffect(() => {
    getTabs();
    return () => {
      detailsTabs && setDetailsTabs(null);
      setIsLoading(null);
    };
  }, []);



  const handleDownloadMAF = useCallback(() => {
    const url = `${Configs.CDN_URL}/healthInsurance/DeclarationOfHealth.pdf`;
    Linking.openURL(url).catch((err) => {
      Alert.alert('Error', 'Unable to open the document');
      console.error('Error opening URL:', err);
    });
  }, []);

  const handleCloseModal = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      {isLoading && <Loader />}

      {/* Fixed Header */}
      <HeaderBackAndTitle
        title="Details"
        onBackPress={handleCloseModal}
      />
      {/* Plan Info Section */}
      <ScrollView
        style={styles.headerScrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.headerScrollContent}
      >
        {/* Plan Info */}
        <View style={styles.planInfoSection}>
          <PlanProviderInfo quote={quote} />
          <PlanLimits limits={quote?.limits} countryProductId={countryProductId} />
        </View>

        {/* Investment or Non-Investment Section */}
        {countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_4 ? (
          <View style={styles.investmentSection}>
            <SelectionProvider quote={quote}>
              <QuoteButton quote={quote} />
            </SelectionProvider>
            <ShowInUsd maturityValue={quote.payableAmount?.id} />

            {(quote.tncDocUrl || quote.policyWordingUrl || quote.keyFactsDocumentUrl) && (
              <View style={styles.policyButtonGroup}>
                {(quote.tncDocUrl || quote.policyWordingUrl) && (
                  <PolicyWording
                    documentUrl={quote.tncDocUrl || quote.policyWordingUrl}
                    countryProductId={countryProductId}
                    enquiryId={enquiryId}
                  />
                )}
                {quote.keyFactsDocumentUrl && (
                  <PolicyWording
                    documentUrl={quote.keyFactsDocumentUrl}
                    countryProductId={countryProductId}
                    enquiryId={enquiryId}
                    label={'Key Facts Document'}
                  />
                )}
              </View>
            )}
          </View>
        ) : (
          <View style={styles.nonInvestmentSection}>
            <View style={styles.policyButtonGroup}>
              {quote.tncDocUrl && (
                <PolicyWording
                  documentUrl={quote.tncDocUrl}
                  countryProductId={countryProductId}
                  enquiryId={enquiryId}
                />
              )}
              {quote.keyFactsDocumentUrl && (
                <PolicyWording
                  documentUrl={quote.keyFactsDocumentUrl}
                  countryProductId={countryProductId}
                  enquiryId={enquiryId}
                  label={'Key Facts Document'}
                />
              )}
              {countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 &&
                countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_13 &&
                countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_50 &&
                countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_41 &&
                countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_29 &&
                countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_14 &&
                countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_11 &&
                countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_12 &&
                countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_18 &&
                countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_58 && (
                  <ViewQuotation
                    enquiryId={enquiryId}
                    quote={quote}
                    isExternalIp={isExternalIp}
                    updateLoadingStatus={(status) => setIsLoading(status)}
                    countryProductId={countryProductId}
                    enquiry={props.enquiry}
                  />
                )}
              {countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 && quote?.providerId === 21 && (
                <TouchableOpacity
                  style={styles.documentLink}
                  onPress={handleDownloadMAF}
                >
                  <Image
                    source={{
                      uri: `${Configs.CDN_URL}/email_images/download-maf.svg`,
                    }}
                    style={styles.documentIcon}
                  />
                  <Text style={styles.documentText}>Download MAF</Text>
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.priceButtonContainer}>
              <SelectionProvider quote={quote}>
                <QuoteButton quote={quote} />
              </SelectionProvider>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Tabs Section - Only TabContent scrolls inside */}
      {detailsTabs?.length > 0 && (
        <View style={styles.tabsContainer}>
          {countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_4 ? (
            <Details
              tabs={detailsTabs || []}
              tabIndex={props.tabIndex}
              providerId={props.quote?.providerId}
              planId={props.quote.planId}
              isMobile={props.isMobile}
              countryProductId={props.countryProductId}
              enquiry={props.enquiry}
              updateMaturityValueHandler={props.updateMaturityValueHandler}
              maturityValue={props.maturityValue}
              updatedYearWiseData={props.updatedYearWiseData}
              quote={props.quote}
            />
          ) : (
            <Tabs
              tabs={detailsTabs || []}
              tabIndex={props.tabIndex}
              planId={props.quote.planId}
              subTpaId={props.quote.subTpaId}
              isMobile={props.isMobile}
              countryProductId={props.countryProductId}
              enquiry={props.enquiry}
              networkHospitalUrl={props.quote.networkHospitalUrl}
              garageListUrl={props.quote.garageListUrl}
              providerId={props.quote?.providerId}
              addons={props.quote?.addons}
              showPriceOnRequest={props.quote?.showPriceOnRequest}
            />
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

function PlanProviderInfo({ quote }) {
  return (
    <View style={styles.providerInfoContainer}>
      <View style={styles.providerLogoContainer}>
        <Image
          source={{ uri: quote.providerLogo }}
          style={styles.providerLogo}
          resizeMode="contain"
        />
        <View style={styles.providerTextContainer}>
          <Text style={styles.planTitle}>{quote.planName}</Text>
          <Text style={styles.providerName}>{quote.providerName}</Text>
        </View>
      </View>
    </View>
  );
}

function PlanLimits({ limits = [], countryProductId }) {
  let _limits = limits;
  if (limits && limits.length && countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2) {
    _limits = limits.slice(-3);
  } else if (
    limits &&
    limits.length &&
    countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_4 &&
    countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
  ) {
    _limits = limits.slice(-2);
  }

  return (
    <View style={styles.limitsContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.limitsList}>
          {_limits.map((limit, index) => {
            return (
              <View key={index} style={styles.limitItem}>
                <Text style={styles.limitTitle}>
                {limit.name}
                </Text>
                <Text style={styles.limitValue}>
                  {limit.value}
                </Text>
                {countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 && (
                  <Text style={styles.productInfoHover}>{limit.value}</Text>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#ffffff',
  },
  handleIndicator: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  backButton: {
    paddingVertical: 4,
    paddingHorizontal: 4,
    marginRight: 8,
  },
  backArrow: {
    fontSize: 18,
    color: '#333',
    fontWeight: '400',
  },
  headerTitle: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  headerSpacer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  headerScrollView: {
    flexGrow: 0,
    flexShrink: 0,
  },
  headerScrollContent: {
    flexGrow: 0,
  },
  tabsContainer: {
    flex: 1,
  },
  flatListContent: {
    flexGrow: 1,
  },
  planInfoSection: {
    padding: 12,
  },
  providerInfoContainer: {
    marginBottom: 12,
  },
  providerLogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  providerLogo: {
    width: 80,
    height: 50,
    marginRight: 10,
  },
  providerTextContainer: {
    flex: 1,
  },
  planTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  providerName: {
    fontSize: 12,
    color: '#666',
  },
  limitsContainer: {
    marginBottom: 12,
  },
  limitsList: {
    flexDirection: 'row',
    paddingHorizontal: 4,
  },
  limitItem: {
    marginRight: 12,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 4,
    minWidth: 100,
  },
  limitTitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  limitValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  productInfoHover: {
    fontSize: 12,
    color: '#007bff',
    marginTop: 2,
  },
  investmentSection: {
    padding: 12,
    backgroundColor: '#f8f9fa',
  },
  nonInvestmentSection: {
    padding: 12,
  },
  policyButtonGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
  },
  priceButtonContainer: {
    marginTop: 8,
  },
  documentLink: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#e3f2fd',
    borderRadius: 4,
  },
  documentIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
  },
  documentText: {
    fontSize: 12,
    color: '#1976d2',
    fontWeight: '500',
  },
  proceedButtonContainer: {
    marginTop: 12,
  },
});

export default React.memo(PlanDetailList);
