import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal,
  ActivityIndicator,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants';
import PlanItem from './PlanItem';
import createStyles from './ComparePlansStyle';
import { comparisonDetails, userSelection } from '../../v2/quotesV2/api/quoteApiCall';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import { useSelector } from 'react-redux';
import Configs from '../../../api/Configs';
import URLUtils from '../../../utilities/URLUtils';

const ComparePlans = (props) => {
  const {
    addRemoveComaprePlans,
    maximumPlans,
    setComparePlans,
    selectedProfileId,
    selectedHealthPlans,
    payTerm,
  } = props;
  const {
    enquiries,
    enquiryId,
    filtersData,
    comparePlans,
    countryProductId,
    isComparePopupVisible,
    refUrl,
  } = useSelector((state) => state.quotesReducer);

  const navigator = useNavigation();

  const [showCompare, setShowCompare] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const styles = useMemo(() => createStyles(), []);

  const isTravelPage = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2;

  const handleSetCompare = useCallback((status) => {
    setShowCompare(status);
    if (setComparePlans) {
      setComparePlans(null, status);
    }
  }, [setComparePlans]);

  const handleCompare = useCallback(async () => {
    if (!comparePlans || comparePlans.length < 2) {
      return;
    }

    setIsLoading(true);

    try {
      let tempObj = {
        profileId: selectedProfileId || 0,
      };

      const planVar = ['planOne', 'planTwo', 'planThree', 'planFour', 'planFive'];
      const planVarGroupId = [
        'planVariantOne',
        'planVariantTwo',
        'planVariantThree',
        'planVariantFour',
        'planVariantFive',
      ];
      const planTPAId = [
        'planSubVariantOne',
        'planSubVariantTwo',
        'planSubVariantThree',
        'planSubVariantFour',
        'planSubVariantFive',
      ];

      for (let i = 0; i < maximumPlans; i++) {
        if (comparePlans && comparePlans.length - 1 >= i) {
          tempObj[planVar[i]] = comparePlans[i].planId;
          if (countryProductId === 3) {
            tempObj[planVarGroupId[i]] = comparePlans[i].copaymentGroupId;
            tempObj[planTPAId[i]] = comparePlans[i].subTpaId;
          }
        }
      }

      const reqData = {
        enquiryId,
        comparisonDetails: [tempObj],
      };
      const res = await comparisonDetails(reqData, refUrl);
      setIsLoading(false);

      if (res) {
        // Navigate to comparison details screen
        const navigationParams = {
          compareQuotesArray: comparePlans,
          enquiryId,
          countryProductId,
          refUrl: null,
        };

        if (selectedProfileId) {
          navigationParams.profileId = selectedProfileId;
        }
        if (payTerm) {
          navigationParams.payTerm = payTerm;
        }
        if (selectedHealthPlans && selectedHealthPlans.length > 0) {
          navigationParams.selectedHealthPlans = selectedHealthPlans;
        }



        navigator.navigate(RouteKeys.COMPARISON_DETAILS, {
          compareQuotesArray: comparePlans,
          refUrl,
          countryProductId,
          enquiryId,
          userSelectionHandler: handleButtonClick,
        });
        handleSetCompare(false);
      }
    } catch (err) {
      console.error('Compare plans error:', err);
      setIsLoading(false);
    }
  }, [
    comparePlans,
    enquiryId,
    countryProductId,
    maximumPlans,
    selectedProfileId,
    selectedHealthPlans,
    payTerm,
    navigator,
    handleSetCompare,
  ]);

    /**
   * @desc handleButtonClick function  filter the plan on basis of planId
   * @param {Object} buttonDatum containing planId and buttonValue(AED)
   */
    const handleButtonClick = (selection, singleQuote = null) => {
      // let quotes = _.flatMap(quotesData, (obj) => obj.quotes);
      // let _selectedPlan =
      //   quotes?.length &&
      //   quotes.find((item, idx) => {
      //     return buttonDatum.planId == item.planId
      //   });
      // const isPreviousInsurer = _selectedPlan?.offers?.some(
      //   (insurer) => insurer.description === "Previous Insurer"
      // );
      // const isPospLead =
      //   enquiries[0]?.utmSource && Utils.checkIsPospLead(enquiries[0]?.utmSource);
      // const isBorRequired = enquiries[0]?.isBorRequired;
      // const isPlanElligibleForBOR =_selectedPlan?.isBorEligible;
      // if (isPreviousInsurer  && isBorRequired && isPlanElligibleForBOR  && !isPospLead && buttonDatum?.isBorEligible) {
      //   handleBorPopup(_selectedPlan);
      // } else {

      //   let isNavigateOnPriceOnRequest = (!buttonDatum.isPriceOnRequest ||
      //     (countryProductId === 1 && (CAR_RAK_PLAN_ID.includes(buttonDatum.planId) ? false: isInternalIp))) ;
      //   //price on reqest button will not proceed to  next step
      //   if (isNavigateOnPriceOnRequest) {
      //     handleProceedButton(_selectedPlan);
      //     //for price on req (BOR) , managing key to open/close of modal
      //   } else if (
      //     window.isCarJourney &&
      //     !isBorRequired &&
      //     isPreviousInsurer &&
      //     isPlanElligibleForBOR
      //   ) {
      //     setBorVerifiedKey(true);
      //   } else {
      //     // handleProceedButton(_selectedPlan);
      //   }
      // }


      setIsLoading(true);
      let params = {
        enquiryId,
        selections: [selection],
      };
      userSelection(params, refUrl)
        .then(async res => {
          if (res.success) {
            setIsLoading(false);
            if (res.next.type == 'REDIRECT' && res?.next?.config?.url) {
              handleRedirect(res.next);
            }
          }
        })
        .catch(err => {
          setIsLoading(false);
          console.log(err, 'error in user selection');
        });

      // if (singleQuote) {
      //   const resWeb = WebEngageManager();
      //   const paramsData = {
      //     page_url: refUrl,
      //   };
      //   resWeb.QuotesSelected(paramsData);
      // }
    };

    const handleRedirect = useCallback(async (next) => {
      const url = next?.config?.url;
      if (url && url.includes(Configs.DOMAIN_URL)) {
          // Use React Navigation for internal navigation
          URLUtils.goToNext(navigator, next);
      } else if (url) {
          // Use React Native Linking for external URLs
          try {
              const supported = await Linking.canOpenURL(url);
              if (supported) {
                  await Linking.openURL(url);
              }
          } catch (error) {
          }
      }
  }, [navigator]);

  const handleRemovePlan = useCallback((plan) => {
    if (addRemoveComaprePlans) {
      addRemoveComaprePlans(plan, true);
    }
  }, [addRemoveComaprePlans]);

  const renderPlanItem = useCallback(({ item, index }) => {
    console.log('renderPlanItem', item);
    return (
      <PlanItem
        plan={item}
        index={index}
        onRemove={handleRemovePlan}
        styles={styles}
      />
    );
  }, [handleRemovePlan, styles]);

  const keyExtractor = useCallback((item, index) => {
    return item.planId?.toString() || index.toString();
  }, []);

  const renderPlansList = useCallback(() => {
    if (!comparePlans || comparePlans.length === 0) {
      return null;
    }

    console.log('comparePlans', comparePlans);
    return (
      <View style={styles.compareContainerLeft}>
        <View style={styles.compareHeader}>
          <Text style={styles.compareSelectedTitle}>Compare Plans</Text>
          <TouchableOpacity
            style={styles.headerCloseButton}
            onPress={() => handleSetCompare(false)}
            activeOpacity={0.7}
          >
            <Text style={styles.headerCloseIcon}>×</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.compareBodyContainer}>
          <FlatList
            data={comparePlans}
            renderItem={renderPlanItem}
            keyExtractor={keyExtractor}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.flatListContent}
            style={{ flexGrow: 0 }}
            ItemSeparatorComponent={() => <View style={{ width: 0 }} />}
            ListFooterComponent={
              comparePlans.length < 2 ? (
                <TouchableOpacity
                  style={styles.addCompareContainer}
                  onPress={() => handleSetCompare(false)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.addMoreButton}>
                    +
                  </Text>
                  <Text style={styles.addMoreText}>Add more</Text>
                </TouchableOpacity>
              ) : null
            }
          />
        </View>

        <Text style={styles.compareSelectedVal}>
          {`${comparePlans.length}/${maximumPlans} Selected`}
        </Text>
      </View>
    );
  }, [
    comparePlans,
    maximumPlans,
    renderPlanItem,
    keyExtractor,
    handleSetCompare,
    styles,
  ]);

  if (!comparePlans || comparePlans.length === 0) {
    return null;
  }

  const isPopupVisible = showCompare || isComparePopupVisible;

  // Travel page simple button
  if (isTravelPage) {
    return (
      <View style={styles.travelCompareButton}>
        <TouchableOpacity
          style={[
            styles.compareButton,
            comparePlans.length < 2 && styles.compareButtonDisabled,
          ]}
          onPress={handleCompare}
          disabled={comparePlans.length < 2 || isLoading}
          activeOpacity={0.7}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.compareButtonText}>
              Compare ({comparePlans.length})
            </Text>
          )}
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <>
      {/* Compare Popup Modal */}
      {isPopupVisible && (
        <Modal
          visible={isPopupVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => handleSetCompare(false)}
        >
          <View style={styles.modalBackdrop}>
            <TouchableOpacity
              style={styles.backdropTouchable}
              activeOpacity={1}
              onPress={() => handleSetCompare(false)}
            />
            <View
              style={[
                styles.compareContainerBottom,
                countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 &&
                styles.travelComparisonType,
              ]}
            >
              {renderPlansList()}
              <View style={styles.compareContainerRight}>
                <TouchableOpacity
                  style={[
                    styles.compareNowButton,
                    comparePlans.length < 2 && styles.compareNowButtonDisabled,
                  ]}
                  onPress={handleCompare}
                  disabled={comparePlans.length < 2 || isLoading}
                  activeOpacity={0.7}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <Text style={styles.compareNowButtonText}>
                      Compare now
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {/* Compare Plans Toggle Button */}
      <TouchableOpacity
        style={[
          styles.compareToggleButton,
          isPopupVisible && styles.compareToggleButtonActive,
        ]}
        onPress={() => handleSetCompare(true)}
        activeOpacity={0.7}
      >
        <Text style={styles.compareToggleButtonText}>
          Compare Plans
          {isTravelPage && comparePlans?.length
            ? ` (${comparePlans.length})`
            : ''}
        </Text>
        <Text style={styles.arrowIcon}>→</Text>
      </TouchableOpacity>
    </>
  );
};

export default React.memo(ComparePlans);
