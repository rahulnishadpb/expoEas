import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, Image, FlatList } from 'react-native';
import { SvgUri } from 'react-native-svg';

import LocalFilters from './LocalFilters';
import ValidationUtils from '../../../../utilities/ValidationUtils.js';
import { isAdnicPlan } from '../../../../utilities/QuoteUtils.js';
import { callRequest } from '../../../v2/quotesV2/api/quoteApiCall.js';
import { useSelector } from 'react-redux';
import Configs from '../../../../api/Configs.js';
import Icons from '../../../../utilities/IconsV2.js';
import StorageUtils from '../../../../utilities/StorageUtils.js';
import StorageKeys from '../../../../utilities/keys/StorageKeys.js';
import styles from './CoPaymentsStyle.js';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip.js';
import PlanSelectionProvider from '../../selectionButton/PlanSelectionProvider.js';
import PlanDetails from '../../planDetail/PlanDetails.js';

let localFilterTimeoutId = null;

const CoPayments = ({
  quote,
  enquiryId,
  setLocalFilterInEnquiry,
  healthCopaymentData,
  countryProductId,
}) => {
  const { refUrl } = useSelector(state => state.quotesReducer);

  const [showAllPlans, setShowAllPlans] = useState(false);
  const [selectedCopaymentGroupId, setSelectedCopaymentGroupId] = useState(null);

  const getCopaymentItemConfig = useCallback((itemId) => {
    const configs = {
      2: {
        src: Icons.IC_PHYSICIAN_CONSULTATION,
        title: 'Physician Consultation',
        tiptitle: 'This is the ​% of the bill you will pay to the facility for meeting the doctor',
      },
      8: {
        src: Icons.IC_PHYSIOTHERAPY,
        title: 'Physiotherapy',
        tiptitle: 'In case of an injury where you require physiotherapy, you will ​pay a % of the same bill',
      },
      3: {
        src: Icons.IC_PHARMACY,
        title: 'Pharmacy',
        tiptitle: 'You will have to pay a ​% of the medication ​bill prescribed by the doctor',
      },
      6: {
        src: Icons.IC_DIAGNOSIS,
        title: 'Diagnosis',
        tiptitle: 'Any medical test is considered a diagnosis,​ i.e.,​ a blood test, an X-ray ​etc. ​Y​ou will pay a ​% of the same bill',
      },
      22: {
        src: Icons.IC_DEDUCTIBLE,
        title: 'Deductible (in AED)',
        tiptitle: 'The initial amount of money an insured individual must pay out of pocket for covered medical expenses before the insurance plan starts covering costs.',
      },
      23: {
        src: Icons.IC_PHARMACEUTICAL_CO_INSURANCE,
        title: 'Pharmaceutical Co-insurance',
        tiptitle: "The percentage of costs shared between you and your insurance company after you've met your deductible.",
      },
    };
    return configs[itemId] || null;
  }, []);

  const renderCopaymentItem = useCallback((item, index) => {
    const config = getCopaymentItemConfig(item.id);
    if (!config) {return null;}

    const isSvg = typeof config.src === 'string' && config.src.endsWith('.svg');

    return (
      <View key={index} style={styles.cardCopayItem}>
        <View style={styles.copayIconContainer}>
          {isSvg ? (
            <SvgUri
              uri={config.src}
              width={18}
              height={18}
              style={styles.copayIcon}
            />
          ) : (
            <Image source={config.src} style={styles.copayIcon} resizeMode="contain" />
          )}
        </View>
        <Text style={styles.copayValueText}>{item.name}</Text>
      </View>
    );
  }, [getCopaymentItemConfig]);

  const showHideCoPayments = useCallback(() => {
    setShowAllPlans(prev => !prev);
  }, []);

  const applyLocalFilter = useCallback(async (selectedQuote) => {
    showHideCoPayments();
    clearTimeout(localFilterTimeoutId);
    if (selectedQuote && ValidationUtils.checkValueExists(selectedQuote.copaymentGroupId)) {
      setSelectedCopaymentGroupId(selectedQuote.copaymentGroupId);

      if (setLocalFilterInEnquiry) {
        setLocalFilterInEnquiry(
          `${selectedQuote.planId}CopaymentDD`,
          selectedQuote.copaymentGroupId
        );
      }

      let updateButton = {
        config: {
          method: 'PUT',
          url: Configs.BASE_URL + `/user/enquiry/${enquiryId}`,
        },
        params: ['enquiryID'],
      };

      let productId = 3;
      let formData = {
        countryProductId: productId,
        [`${selectedQuote.planId}CopaymentDD`]: {
          dataType: 2,
          value: selectedQuote.copaymentGroupId,
        },
      };

      try {
        const deviceUuid = StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID);
        const visitId = StorageUtils.getDataFromStorage(StorageKeys.VISIT_ID);

        if (deviceUuid !== null) {
          formData.deviceUuid = deviceUuid;
        }

        if (visitId !== null) {
          formData.visitId = parseInt(visitId, 10);
        }
      } catch (error) {
        console.log('Error reading from AsyncStorage:', error);
      }

      localFilterTimeoutId = setTimeout(() => {
        try {
          callRequest(
            updateButton.config.url,
            updateButton.config.method ? updateButton.config.method : 'GET',
            formData,
            refUrl
          );
        } catch (error) {}
      }, 2000);
    }
  }, [enquiryId, setLocalFilterInEnquiry, showHideCoPayments, refUrl]);

  const renderCoPaymentList = useCallback((data) => {
    let copayments = data.filteredOptions;
    if (copayments && copayments.length) {
      // console.log('copayments1111', copayments);
      return (
        <View style={styles.cardCopay}>
          <View style={styles.cardCopayHeader}>
            <Text style={styles.textCopay}>Copay :</Text>
            {quote.copayGroups && quote.copayGroups.length > 1 && (
              <TouchableOpacity
                style={styles.changeButton}
                onPress={showHideCoPayments}
                activeOpacity={0.7}
              >
                <Text style={styles.changeButtonText}>Change options</Text>
                <View style={styles.dropArrow} />
              </TouchableOpacity>
            )}

            <View style={styles.tooltipContainer}>
              <CustomTooltip text="This is what you'll pay your health provider when claiming with this policy for hospitalization">
                <View style={styles.infoIconCircle}>
                  <Text style={styles.infoIconText}>i</Text>
                </View>
              </CustomTooltip>
            </View>

            {(quote.tabs || quote.tabsUrl) && (
              <View style={styles.planDetailsContainer}>
                <PlanSelectionProvider quote={quote}>
                  <PlanDetails
                    quote={quote}
                    countryProductId={countryProductId}
                    style={styles.btnPlanDetails}
                  />
                </PlanSelectionProvider>
              </View>
            )}
          </View>
          <View style={styles.cardCopayBody}>
            <FlatList
              data={copayments}
              renderItem={({ item, index }) => renderCopaymentItem(item, index)}
              keyExtractor={(item, index) => `copayment-${item.id}-${index}`}
              contentContainerStyle={styles.listContainer}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              scrollEnabled={true}
            />
          </View>

          {showAllPlans && (
            <LocalFilters
              localFilters={quote?.copayGroups}
              closePopup={showHideCoPayments}
              applyLocalFilter={applyLocalFilter}
              quote={quote}
              healthCopaymentData={healthCopaymentData}
              selectedCopaymentGroupId={selectedCopaymentGroupId}
            />
          )}
        </View>
      );
    }
    return null;
  }, [quote, showAllPlans, showHideCoPayments, applyLocalFilter, healthCopaymentData, selectedCopaymentGroupId, renderCopaymentItem, countryProductId]);

  const renderNoCoPayments = useCallback(() => {
    return (
      <View style={styles.noCoPaymentsContainer}>
        <Text style={styles.noCoPaymentsTitle}>Co-Payments</Text>
        <Text style={styles.noCoPaymentsContent}>Not Available</Text>
      </View>
    );
  }, []);

  if (!quote) {return null;}

  let filteredOptions = [];
  let selectedCoPay = healthCopaymentData?.find((filterCopayment) => filterCopayment.copaymentGroupId === quote?.copaymentGroupId);

  if (selectedCoPay) {
    let physician = selectedCoPay.copaymentValueName2;
    let diagnosis = selectedCoPay.copaymentValueName1;
    let pharmacy = selectedCoPay.copaymentValueName3;
    let physiotherapy = selectedCoPay.copaymentValueName4;
    let deductible = selectedCoPay.copaymentValueName6;
    let coInsurance = selectedCoPay.copaymentValueName7;

    if (isAdnicPlan(quote)) {
      //copaymentId6: 22
      //copaymentId7: 23
      if (selectedCoPay?.copaymentId6 === 22) {
        filteredOptions.push({
          id: selectedCoPay?.copaymentId6,
          name: deductible,
        });
      }
      if (selectedCoPay?.copaymentId7 === 23) {
        filteredOptions.push({
          id: selectedCoPay?.copaymentId7,
          name: coInsurance,
        });
      }
    } else {
      if (selectedCoPay?.copaymentId1 === 6) {
        filteredOptions.push({
          id: selectedCoPay?.copaymentId1,
          name: diagnosis,
        });
      }
      if (selectedCoPay?.copaymentId2 === 2) {
        filteredOptions.push({
          id: selectedCoPay?.copaymentId2,
          name: physician,
        });
      }
      if (selectedCoPay?.copaymentId3 === 3) {
        filteredOptions.push({
          id: selectedCoPay?.copaymentId3,
          name: pharmacy,
        });
      }
      if (selectedCoPay?.copaymentId4 === 8) {
        filteredOptions.push({
          id: selectedCoPay?.copaymentId4,
          name: physiotherapy,
        });
      }
    }
  }

  if (filteredOptions?.length) {
    return renderCoPaymentList({
      copayments: filteredOptions,
      filteredOptions,
    });
  }

  return renderNoCoPayments();
};

export default React.memo(CoPayments);
