import { isEqual, cloneDeep as _cloneDeep } from 'lodash';
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, Text, TouchableOpacity, Image, Modal, ScrollView } from 'react-native';
import {  useDispatch, useSelector } from 'react-redux';
import { togglerCarValue, setQuoteFilter, setEnquiries } from '../../actions/QuoteActions';


import Radio from './components/Radio.js';
import Checkbox from './components/Checkbox.js';
import Slider from './components/Slider.js';
import ViewAddons from './ViewAddons';

import { findEnquiry } from '../../../../utilities/QuoteUtils.js';
import StorageUtils from '../../../../utilities/StorageUtils';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import { styles } from './QuickFilterDropDownStyle.js';
import { checkUtmCBDCrossSell, mode } from '../../../../utilities/QuoteUtils.js';
import Icons from '../../../../utilities/IconsV2.js';
import CarValuePopup from '../filterUi/CarValuePopup.js';
import Loader from '../../../../common/v2/loader/Loader.js';
import { getEnquiries } from '../../../v2/quotesV2/api/quoteApiCall.js';
import {
  applyFilters,
  getFilterList,
  saveFiltersSort,
} from '../../actions/filterPopupActions';
import MultiselectRadio from '../filterUi/MultiSelectRadio.js';
import CarIdvLoaderPopup from '../../car/carIdvLoader/CarIdvLoaderPopup.js';


const QuickFilterDropDown = (props) => {
  const dispatch = useDispatch();

  const { toggleCarValue, filters, enquiries, enquiryId, countryProductId, refUrl } = useSelector(state => state.quotesReducer);
  const quoteFilterData = useSelector(state => state.quotesReducer?.quoteFilter);

  const quoteFilter = quoteFilterData?.[toggleCarValue ? toggleCarValue : props?.item?.filterSortMasterId];
  const [isDropDownVisible, setDropDownStatus] = useState(
    false || props.showHospital
  );
  const [isCarIdvLoaderPopup, setCarIdvLoaderPopup] = useState(false);
  const [filter, setFilter] = useState([]);
  const [sorts, setSorts] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [values, setValues] = useState({});
  const [isError, setError] = useState(false);
  const [previousPolicyIdv, setPreviousPolicyIdv] = React.useState(null);

  const enquiry = useMemo(() => {
    return enquiries?.find((enquiry) => {
      return enquiry.enquiryId === enquiryId;
    });
  }, [enquiries, enquiryId]);

  const isCarJourney = countryProductId === 1;
  const isTermJourney = countryProductId === 5 || countryProductId === 6 || countryProductId === 14;
  const isInvestmentJourney = countryProductId === 4;
  const isHealthJourney = countryProductId === 3;

  // useEffect(() => {
  //   console.log(enquiries, 'enquiries2222');
  //   // if (enquiries) initData(enquiries);
  // }, [props.enquiries]);

  // const initData = (enquiries) => {
  //   const enquiry = enquiries.find((enquiry) => {
  //     return enquiry.enquiryId === enquiryId;
  //   });
  //   const { filters, sorts, previousPolicyIdvDD } = enquiry;
  //   dispatch(setEnquiries(enquiries));
  //   dispatch(saveFiltersSort(filters, sorts));
  //   updateFilters({
  //     filters: filters,
  //     sorts: sorts,
  //     previousPolicyIdvDD: previousPolicyIdvDD ? previousPolicyIdvDD : null
  //   });
  //   setFilter(filters);
  //   setSorts(sorts);
  //   setPreviousPolicyIdv(previousPolicyIdvDD ? previousPolicyIdvDD : null);
  // };

/**
 * closeCarValuePopup function to toggle slider  when opened from HealthQuote CarValue(AED) (limit comp.)
 * handled by reducer function toggleCarValue.
 */
  const closeCarValuePopup = useCallback(() => {
    dispatch(togglerCarValue(''));
    updateIdv(enquiry?.previousPolicyIdvDD);
  }, [dispatch, enquiry?.previousPolicyIdvDD, updateIdv]);

  const closeSortPopup = useCallback(() => {
    dispatch(togglerCarValue(''));
  }, []);

  async function onShowDropDown() {
    if (!isDropDownVisible) {
       //Added GA Event
      // if (props.countryProductId && props.enquiryId && props?.item) {
      //   customDataLayerMethod({
      //     event: "tabClick",
      //     tabName: `${props?.item?.displayName}`,
      //     productId: props.countryProductId,
      //     enquiryId: props.enquiryId,
      //   });
      // }
    }
    if (isCarJourney && !isDropDownVisible && props?.item?.filterSortMasterId == 5 && props.progress < 70) {
      changeCarIdvLoaderStatus(true);
      setTimeout(() => {
        changeCarIdvLoaderStatus(false);
      }, 1800);
    } else {
      if (!isDropDownVisible) {
        if (props?.item?.path && (!quoteFilter || !props?.item?.values && !values[props?.item?.filterSortMasterId])) {
          let quotes = [];
          if (props.quotes) {
            props.quotes.map((quote, index) => {
                if (quote.quotes) {
                  quotes.push(...quote.quotes);
                } else {
                  quotes.push(quote);
                }
            });
          }
          let response = await getFilterList(
            props?.item?.path,
            props?.item?.countryProductId,
            enquiryId,
            props?.item?.params,
            enquiry,
            quotes,
            refUrl
          );
          let obj = values;
          if (response?.recommendedIdv) {
            let recommendedIdvFromAPI = null;
              let currentYear = new Date().getFullYear();
              if (enquiry?.utmSource != 'Renewal_CJ' && enquiry?.modelYear?.id && enquiry?.modelYear?.id <= (currentYear - 3)) {
                let modeIdv = mode(quotes, response?.idvSlider);
                if (modeIdv) {
                  recommendedIdvFromAPI = {
                    id: modeIdv,
                    name: `AED ${(modeIdv).toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,')}`,
                  };
                }
              } else {
                recommendedIdvFromAPI = response.recommendedIdv;
              }
              response.recommendedIdv = recommendedIdvFromAPI;
              dispatch(setQuoteFilter({
                idvSlider: response?.idvSlider,
                recommendedIdv: response?.recommendedIdv,
              }, props?.item?.filterSortMasterId));
          } else {
            dispatch(setQuoteFilter(response, props?.item?.filterSortMasterId));
          }

          obj[props?.item?.filterSortMasterId] = response;

          setValues(obj);
          setDropDownStatus(!isDropDownVisible);
          updateIdv(enquiry?.previousPolicyIdvDD);
        } else {
          if (isCarJourney && props?.item?.filterSortMasterId == 5 && props?.item?.values && values[props?.item?.filterSortMasterId]) {
            let response = values[props?.item?.filterSortMasterId];
            let obj = values;
            let recommendedIdvFromAPI = null;
              let currentYear = new Date().getFullYear();
              if (enquiry?.utmSource != 'Renewal_CJ' && enquiry?.modelYear?.id && enquiry?.modelYear?.id <= (currentYear - 3)) {
                let quotes = [];
                if (props.quotes) {
                  props.quotes.map((quote, index) => {
                      if (quote.quotes) {
                        quotes.push(...quote.quotes);
                      } else {
                        quotes.push(quote);
                      }
                  });
                }
                let modeIdv = mode(quotes, response?.idvSlider);
                if (modeIdv) {
                  recommendedIdvFromAPI = {
                    id: modeIdv,
                    name: `AED ${(modeIdv).toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,')}`,
                  };
                }
              } else {
                recommendedIdvFromAPI = response?.recommendedIdv;
              }
              response.recommendedIdv = recommendedIdvFromAPI;
              obj[props?.item?.filterSortMasterId] = response;
              setValues(obj);
          }

          setDropDownStatus(!isDropDownVisible);
        }
      } else if (isDropDownVisible) {
        const enquiry = enquiries?.find((enquiry) => {
          return enquiry.enquiryId === enquiryId;
        });
        updateIdv(enquiry?.previousPolicyIdvDD);
        setDropDownStatus(!isDropDownVisible);
      }
      if (props.onClose) {
        props.onClose(false);
      }
    }
  }

  function changeCarIdvLoaderStatus(status) {
    setCarIdvLoaderPopup(status);
  }

  const updateFilters = useCallback((value, isError = false) => {
    setError(isError);
    if (value && value.filter) {
      setFilter(value.filter);
    }
    if (value && value.sorts) {
      setSorts(value.sorts);
    }
  }, []);

  const updateIdv = useCallback((previousPolicyIdvDD) => {
    setPreviousPolicyIdv(previousPolicyIdvDD);
  }, []);

  const getEnquiriesDetail = async (enquiryId) => {
    const response = await getEnquiries(
      { enquiryIds: [enquiryId] },
      refUrl,
      countryProductId,
    );
    return response;
  };

  // Create a function to check if an object already exists in the array
  function isFilterUnique(newFilter, filters) {
    return !filters.some(filter => isEqual(filter, newFilter));
  }

  //Round to the nearest max value for term life cover and life policy term.
  function roundToNearestMax() {
    if (!isTermJourney) {return;}
    const { item } = props;

    let filters = _cloneDeep(filter);
    let searchFilter = filters
      .find(( v ) => v.filterSortMasterId === item?.filterSortMasterId);

    let adjustedValue = parseInt(searchFilter?.values[0]);
    let min = !!item?.values?.length && item?.values?.[0]?.id;
    let max = !!item?.values?.length && item?.values?.[item?.values?.length - 1]?.id;
    let interval = item?.values?.length > 0 && item?.values?.[1]?.id - item?.values?.[0]?.id;


    if (searchFilter?.values[0] < min) {
      adjustedValue = min;
    } else if (searchFilter?.values[0] > max) {
      adjustedValue = max;
    } else {
      const remainder = adjustedValue % interval;
      if (remainder !== 0) {
        adjustedValue += interval - remainder;
      }
    }
    searchFilter.values = [adjustedValue.toString()];

    // Check if the filter is unique before pushing
    if (isFilterUnique(searchFilter, filters)) {
      filters.push(searchFilter);
    }
    return filters;

  }

  function onApplyFilters(reset, key) {
    if (isError) {
      return;
    }
    const { item: { filterSortMasterId } } = props;
    setLoading(true);
    let enquiryId = props.enquiryId;

    let filter1 =
    isTermJourney
    && ( filterSortMasterId == '5'
      || filterSortMasterId == '4'
    ) ? roundToNearestMax()
      : filter;

    let sorts1 = sorts;
    let previousPolicyIdv1 = previousPolicyIdv;
    if (reset) {
      filter1 = checkUtmCBDCrossSell(props.enquiries[0].utmSource) ? filters.filter(item=> item?.filterSortMasterId === 1) : [];
      sorts1 = [];
      previousPolicyIdv1 = null;
    }
    props.saveFiltersSort(filter1, sorts1);
    const enquiry = props?.enquiries.find((enquiry) => {
      return enquiry.enquiryId === enquiryId;
    });
    applyFilters(enquiryId, filter1, sorts1, previousPolicyIdv1, enquiry, refUrl)
      .then((response) => {
        setTimeout(() => {
          setLoading(false);
          //popup will close after Apply clicked
          // handled slider cav value separately , opened from limit.js
          if (!reset) {
            if (key === 'carValue') {
              closeCarValuePopup();
            } else if (key === 'sort'){
              closeSortPopup();
              props?.setShowSortPopup(false);
            } else {
              onShowDropDown();
            }
          }
          dispatch(setQuoteFilter(null));
            getEnquiriesDetail(props.enquiryId).then((response) => {
            const enquiries = response.data;
            props.setEnquiries(enquiries);
               //Remove session id if any filter changes
               const sessionId = StorageUtils.getDataFromStorage(StorageKeys.SESSION_ID);
               if (sessionId) {
                StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
              }
            // Update local state from enquiries
            const updatedEnquiry = enquiries.find((e) => e.enquiryId === props.enquiryId);
            if (updatedEnquiry) {
              const { filters, sorts, previousPolicyIdvDD } = updatedEnquiry;
              setFilter(filters || []);
              setSorts(sorts || []);
              setPreviousPolicyIdv(previousPolicyIdvDD || null);
            }

            if (props.startTimer && (isCarJourney || isHealthJourney)) {
              props.startTimer();
            }
            if (props.getQuotes) {
              props.getQuotes(enquiries, props.enquiryId, props.countryProductId);
            }
            if (props.getQuotesData) {
              props.getQuotesData(findEnquiry(enquiries, props.enquiryId), props.filtersData);
            }
          });
        }, 1000);
      })
      .catch((e) => {
        setLoading(false);
      });
  }
  const resetFilters = (e) => {
    //emptied the filter  and sorts array
    setSorts([]);
    setFilter([]);
    onApplyFilters(true);
  };

  // Memoize the data object to prevent unnecessary re-renders
  const sliderData = useMemo(() => {
    return {
      ...props?.item,
      values: values[props?.item?.filterSortMasterId] || props?.item?.values,
    };
  }, [props?.item, values, props?.item?.filterSortMasterId]);

  const renderItems = (itemObj) => {
    let itemUi = null;

    switch (itemObj.fieldType) {
       case  'slider':
        itemUi = (
          <Slider
          filtersData={props.filtersData}
          data={sliderData}
          fieldId={itemObj.displayName}
          filter={filter}
          sort={sorts}
          updateFilters={updateFilters}
          toggleDropdown={onShowDropDown}
          enquiries={props.enquiries}
          enquiryID={props.enquiryId}
          isIndianIp={props.isIndianIp}
          enquiry={enquiry}
          quotes={props.quotes}
          previousPolicyIdv={previousPolicyIdv}
          updateIdv={updateIdv}
          />
        );
        break;
      case 'checkbox':
        itemUi = (
          <Checkbox
            filtersData={props.filtersData}
            data={sliderData || values}
            fieldId={`${itemObj.fieldTypeId}_${itemObj.filterSortMasterId}`}
            filter={filter}
            sort={sorts}
            enquiries={props.enquiries}
            enquiryID={props.enquiryId}
            updateFilters={updateFilters} //  get selectedFilter
            toggleDropdown={onShowDropDown} // popup handled
            countryProductId={props.countryProductId}
          />
        );
        break;
      case 'radio':
        itemUi = (
          <Radio
            filtersData={props.filtersData}
            data={sliderData}
            fieldId={`${itemObj.fieldTypeId}_${itemObj.filterSortMasterId}`}
            filter={filter}
            sort={sorts}
            updateFilters={updateFilters}
            toggleDropdown={onShowDropDown}
            enquiries={props.enquiries}
            enquiryID={props.enquiryId}
          />
        );
        break;
      case 'multiSelectRadio':
        itemUi = (
          <MultiselectRadio
            filtersData={props.filtersData}
            data={sliderData}
            enquiryId={props.enquiryId}
            fieldId={`${itemObj.fieldTypeId}_${itemObj.filterSortMasterId}`}
            enquiries={props.enquiries}
            updateFilters={updateFilters}
            toggleDropdown={onShowDropDown}
            filter={filter}
            sort={sorts}
          />
        );
        break;
        case 'addons':
         itemUi = (
          <ViewAddons
            addOns={itemObj.values}
            countryProductId={props.countryProductId}
            getQuotes={props.getQuotes}
            enquiryId={props.enquiryId}
            enquiries={props.enquiries}
            selectedOption={{value: enquiry.addOns}}
            setEnquiries={props.setEnquiries}
            setAddOns={props.setAddOns}
            startTimer={props.startTimer}
            toggleDropdown={onShowDropDown}
            setLoadingStatus={props.setLoadingStatus}
            abortV2Calls={props.abortV2Calls}
          />
         );
      default:
        break;
    }
    return (
      <Modal
        visible={isDropDownVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => onShowDropDown()}
      >
        <View style={styles.modalOverlay}>
          {itemObj.fieldType == 'addons' && (
            <TouchableOpacity
              style={styles.backdropClose}
              activeOpacity={1}
              onPress={() => onShowDropDown()}
            />
          )}
          <View style={styles.modalContainer}>
            <View style={styles.modalInner}>
              <ScrollView
                style={styles.modalBody}
                contentContainerStyle={styles.modalBodyContent}
                showsVerticalScrollIndicator={false}
              >
                {itemUi}
              </ScrollView>
              {itemObj.fieldType != 'addons' && (
                <View style={styles.modalFooter}>
                  <TouchableOpacity
                    style={[styles.applyButton]}
                    onPress={() => onApplyFilters()}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.applyButtonText]}>
                      Apply
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
          {isLoading && <Loader />}
        </View>
      </Modal>
    );
  };

  function getClassName(fieldID, masterID) {
    let isActive = false;
    if (masterID !== 0) {
      if (filter && filter.length > 0) {
        filter.map((item, i) => {
          if (item?.filterSortMasterId == masterID) {
            isActive = true;
          }
        });
      }
    } else {
      if (sorts && sorts.length > 0) {
        props.filtersData &&
          props.filtersData
            .filter((item) => item?.filterSortMasterId == 0)?.[0]?.values?.map((dataObj) => {
              if (dataObj.id == sorts[0]?.filterSortMasterId) {
                isActive = true;
              }
            });
      }
    }
    return isActive ? [styles.formWrapper, styles.formWrapperActive] : styles.formWrapper;
  }
  function getDisplayName(fieldID, masterID) {
    let displayName = '';
    //sort filterMasterID === 0
    if (masterID == 0) {
      if (sorts && sorts.length > 0) {
        props.filtersData &&
          props.filtersData
            .filter((item) => item?.filterSortMasterId == masterID)?.[0]
            ?.values?.map((dataObj) => {
              if (dataObj.id == sorts[0].filterSortMasterId) {
                displayName = dataObj.name;
              }
            });
      }
    } else if (props.item?.fieldType == 'checkbox') {
      if (filter && filter.length > 0) {
        displayName =
          filter &&
          filter.filter((item) => item?.filterSortMasterId == masterID)?.[0]
            ?.values.length;
      }
    }

    return displayName;
  }
  let containerStyle = getClassName(
    props.item?.displayName,
    props.item?.filterSortMasterId
  );
  let _displayName = getDisplayName(
    props.item?.displayName,
    props.item?.filterSortMasterId
  );
  let limitValue = toggleCarValue
    && props.filtersData.find(item => item?.filterSortMasterId == toggleCarValue);
  if (limitValue && toggleCarValue != '0') {
    // limitValue.values = quoteFilter;
  }

  //adding check for crossSell credit card journey, bank filter should not be reset
  function isResetEligible() {
    if (isCreditCardJourney && checkUtmCBDCrossSell(enquiry?.utmSource)) {
      const shouldReturnTrue = enquiry?.filters?.some(obj => obj.filterSortMasterId !== 1 && obj.values);
      return !!shouldReturnTrue;
    } else if (isInvestmentJourney || isTermJourney) {
      return false;
    }
    else {return true;}
  }
  return (
    <>
      {(countryProductId == 3 ? !props.showHospital : !isCarJourney) &&
      props?.item?.fieldType == 'button' ? (
        <View style={styles.containerResetAll}>
          {enquiry?.isUserFilterApplied && isResetEligible() ? (
            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => resetFilters()}
              activeOpacity={0.7}
            >
              <Image
                source={Icons.IC_CLOSE_BLACK}
                style={styles.iconFilter}
                resizeMode="contain"
              />
              <Text style={styles.resetButtonText}>Reset filter</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      ) : !isCarJourney && (
        <View style={containerStyle}>
          <View style={styles.dropdownContainer}>
            <View style={styles.dropArrow} />
            <TouchableOpacity
              style={styles.inputDropdown}
              onPress={() => onShowDropDown()}
              activeOpacity={0.7}
            >
              <Text style={styles.textWid}>{props.item?.displayName}</Text>
              <Text style={props.item?.fieldType == 'checkbox' ? styles.displayCheckbox : styles.displayName}>
                {_displayName && _displayName}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      <>
        {isDropDownVisible && props.item?.fieldType != 'button' && renderItems(props.item)}
       {/* Slider popup opened when clicked  on limit values  */}
        {toggleCarValue &&
          props?.item?.fieldType === 'slider' && limitValue && toggleCarValue != '0' && (
            <Modal
              visible={true}
              transparent={true}
              animationType="slide"
              onRequestClose={closeCarValuePopup}
            >
              <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                  <View style={styles.modalInner}>
                    {/* <ScrollView
                      style={styles.modalBody}
                      contentContainerStyle={styles.modalBodyContent}
                      showsVerticalScrollIndicator={false}
                    > */}
                      <CarValuePopup
                        filter={filter}
                        updateFilters={updateFilters}
                        toggleDropdown={closeCarValuePopup}
                        previousPolicyIdv={previousPolicyIdv}
                        updateIdv={updateIdv}
                      />
                    {/* </ScrollView> */}
                    <View style={styles.modalFooter}>
                      <TouchableOpacity
                        style={styles.applyButton}
                        onPress={() => onApplyFilters(false, 'carValue')}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.applyButtonText}>Apply</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                {isLoading && <Loader />}
              </View>
            </Modal>
          )}
        {toggleCarValue &&
          props?.item?.fieldType === 'radio' && toggleCarValue == '0' && (
            <Modal
              visible={true}
              transparent={true}
              animationType="slide"
              onRequestClose={() => {
                props?.setShowSortPopup(false);
                closeSortPopup();
              }}
            >
              <View style={styles.modalOverlay}>
                <TouchableOpacity
                  style={styles.backdropClose}
                  activeOpacity={1}
                  onPress={() => {
                    props?.setShowSortPopup(false);
                    closeSortPopup();
                  }}
                />
                <View style={styles.modalContainer}>
                  <View style={styles.modalInner}>
                    <ScrollView
                      style={styles.modalBody}
                      contentContainerStyle={styles.modalBodyContent}
                      showsVerticalScrollIndicator={false}
                    >
                      <Radio
                        filtersData={props.filtersData}
                        data={{ ...limitValue, values: props?.item?.values }}
                        fieldId={limitValue?.displayName}
                        filter={filter}
                        sort={sorts}
                        updateFilters={updateFilters}
                        toggleDropdown={closeSortPopup}
                        enquiries={props.enquiries}
                        enquiryID={props.enquiryId}
                      />
                    </ScrollView>
                    {limitValue.fieldType != 'addons' && (
                      <View style={styles.modalFooter}>
                        <TouchableOpacity
                          style={styles.applyButton}
                          onPress={() => onApplyFilters(false, 'sort')}
                          activeOpacity={0.7}
                        >
                          <Text style={styles.applyButtonText}>Apply</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                </View>
              </View>
            </Modal>
          )}
         {isCarJourney && isCarIdvLoaderPopup && (
           <View style={styles.sliderLoader}>
             <CarIdvLoaderPopup
               showLoaderPopup={isCarIdvLoaderPopup}
               closePopup={changeCarIdvLoaderStatus}
             />
           </View>
         )}
        </>
    </>
  );
};

export default React.memo(QuickFilterDropDown);
