import {useCallback, useState} from 'react';

export const useQuotesState = () => {
  // UI State
  const [isQuickFilters, setIsQuickFilters] = useState(false);
  const [quickFilterSortMasterId, setQuickFilterSortMasterId] = useState(null);
  const [compareQuotesArray, setCompareQuotesArray] = useState([]);
  const [isShowPolicyTerm, setIsShowPolicyTerm] = useState(false);
  const [isShowAvailableRider, setIsShowAvailableRider] = useState(false);
  const [isBorEligible, setIsBorEligible] = useState(false);
  const [borEligibleQuotes, setBorEligibleQuotes] = useState(null);
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const [isShowCompareDetails, setIsShowCompareDetails] = useState(false);
  const [isToolTipShow, setIsToolTipShow] = useState(false);
  const [isLandingQuestionModalVisible, setIsLandingQuestionModalVisible] = useState(false);
  const [isLandingQuestionModalForcedClosed, setisLandingQuestionModalForcedClosed] = useState(false);
  const [selectedPlanDetailsQuotes, setSelectedPlanDetailsQuotes] = useState(null);
  const [previousDigitalSignImage, setPreviousDigitalSignImage] = useState(null);
  const [digitalSignCallFrom, setDigitalSignCallFrom] = useState(null);
  const [isShowPlanDetails, setIsShowPlanDetails] = useState(false);
  const [isNetworkListVisible, setisNetworkListVisible] = useState(false);
  const [selectedRiderQuote, setSelectedRiderQuote] = useState(null);
  const [isShowSaveMoney, setIsShowSaveMoney] = useState(false);
  const [isGrowthCalculatorVisible, setIsGrowthCalculatorVisible] = useState(false);
  const [isShowSaveUptoRate, setIsShowSaveUptoRate] = useState(false);
  const [isShowUsd, setIsShowUsd] = useState(false);
  const [isAnnualTrip, setIsAnnualTrip] = useState(false);
  const [isshortVisible, setIsshortVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [isFinalLoaderVisible, setIsFinalLoaderVisible] = useState(false);

  // Selection state
  const [selectedPlanArray, setSelectedPlanArray] = useState([]);
  const [selectedShortArray, setSelectedShortArray] = useState([]);
  const [shortListedPlan, setShortListedPlan] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Filter and sort state
  const [sortFiltersPayload, setSortFiltersPayload] = useState({
    filters: [],
    sorts: [],
  });
  const [selectedFilters, setSelectedFilters] = useState(null);

  // Layout state
  const [xAxis, setXAxis] = useState([]);

  // Handler functions
  const handleBorPopup = useCallback(({status, quote}) => {
    setIsBorEligible(status);
    setBorEligibleQuotes(quote);
  }, []);

  const handleSaveMoneyModal = useCallback((status) => {
    setIsShowSaveMoney(status);
  }, []);

  const onGrowthHandler = useCallback(() => {
    setIsGrowthCalculatorVisible(!isGrowthCalculatorVisible);
  }, [isGrowthCalculatorVisible]);

  const handleSplitTabbyPopup = useCallback(() => {
    // Implementation for split tabby popup
  }, []);

  const quickFilterMasterIdHandler = useCallback((masterId) => {
    setQuickFilterSortMasterId(masterId);
  }, []);

  const quickFilterVisibiltyHandler = useCallback((isVisible) => {
    setIsQuickFilters(isVisible);
  }, []);

  const comparsionDetailsPopupHandler = useCallback((isVisible) => {
    setIsShowCompareDetails(isVisible);
  }, []);

  const insurerCertificateHandler = useCallback((isVisible) => {
    // Implementation for insurer certificate handler
  }, []);

  const PolicyTermModalHandler = useCallback((isVisible) => {
    setIsShowPolicyTerm(isVisible);
  }, []);

  const onLayoutHandler = useCallback((event) => {
    const {x, y, width, height} = event.nativeEvent.layout;
    setXAxis(prev => [...prev, {x, y, width, height}]);
  }, []);

  const onFiltersChangeHandler = useCallback((
    operationTypeDisplayName,
    fieldType,
    key,
    value
  ) => {
    let tempSortFiltersPayload = {...sortFiltersPayload};
    let filters = [...tempSortFiltersPayload.filters];
    let sorts = [...tempSortFiltersPayload.sorts];

    if (operationTypeDisplayName === 'Sort') {
      sorts = [{filterSortMasterId: +value}];
    } else {
      if (filters.find(filter => filter.filterSortMasterId === key)) {
        filters = filters?.map(filter => {
          if (filter.filterSortMasterId === key) {
            if (fieldType === 'radio' || fieldType === 'slider') {
              return {...filter, values: [`${value}`]};
            } else if (fieldType === 'multiSelectRadio') {
              let newFilterValue = [...filter.values];
              if (filter.values.find(singleFiltervalue => singleFiltervalue.id === value.id)) {
                newFilterValue = filter?.values?.map(singleFiltervalue => {
                  if (singleFiltervalue.id === value.id) {
                    return {
                      id: value.id,
                      values: [`${value.value}`],
                    };
                  } else {
                    return {...singleFiltervalue};
                  }
                });
              } else {
                newFilterValue.push({
                  id: value.id,
                  values: [`${value.value}`],
                });
              }
              return {...filter, values: newFilterValue};
            } else {
              let newFilterValue = [...filter.values];
              if (filter.values.find(singleFiltervalue => singleFiltervalue === value)) {
                newFilterValue = filter.values.filter(singleFiltervalue => singleFiltervalue !== value);
              } else {
                newFilterValue.push(value);
              }
              return {...filter, values: newFilterValue};
            }
          } else {
            return {...filter};
          }
        });
      } else {
        if (fieldType === 'radio' || fieldType === 'slider') {
          filters.push({
            filterSortMasterId: key,
            values: [`${value}`],
          });
        } else if (fieldType === 'multiSelectRadio') {
          filters.push({
            filterSortMasterId: key,
            values: [
              {
                id: value.id,
                values: [`${value.value}`],
              },
            ],
          });
        } else {
          filters.push({
            filterSortMasterId: key,
            values: [value],
          });
        }
      }
    }

    setSortFiltersPayload({
      filters,
      sorts,
    });
  }, [sortFiltersPayload]);

  return {
    // UI State
    isQuickFilters,
    setIsQuickFilters,
    quickFilterSortMasterId,
    setQuickFilterSortMasterId,
    compareQuotesArray,
    setCompareQuotesArray,
    isShowPolicyTerm,
    setIsShowPolicyTerm,
    isShowAvailableRider,
    setIsShowAvailableRider,
    isBorEligible,
    setIsBorEligible,
    borEligibleQuotes,
    setBorEligibleQuotes,
    isShowFilter,
    setIsShowFilter,
    isLoader,
    setIsLoader,
    isShowCompareDetails,
    setIsShowCompareDetails,
    isToolTipShow,
    setIsToolTipShow,
    isLandingQuestionModalVisible,
    setIsLandingQuestionModalVisible,
    isLandingQuestionModalForcedClosed,
    setisLandingQuestionModalForcedClosed,
    selectedPlanDetailsQuotes,
    setSelectedPlanDetailsQuotes,
    previousDigitalSignImage,
    setPreviousDigitalSignImage,
    digitalSignCallFrom,
    setDigitalSignCallFrom,
    isShowPlanDetails,
    setIsShowPlanDetails,
    isNetworkListVisible,
    setisNetworkListVisible,
    selectedRiderQuote,
    setSelectedRiderQuote,
    isShowSaveMoney,
    setIsShowSaveMoney,
    isGrowthCalculatorVisible,
    setIsGrowthCalculatorVisible,
    isShowSaveUptoRate,
    setIsShowSaveUptoRate,
    isShowUsd,
    setIsShowUsd,
    isAnnualTrip,
    setIsAnnualTrip,
    isshortVisible,
    setIsshortVisible,
    searchText,
    setSearchText,
    modalVisible,
    setModalVisible,
    isFinalLoaderVisible,
    setIsFinalLoaderVisible,

    // Selection state
    selectedPlanArray,
    setSelectedPlanArray,
    selectedShortArray,
    setSelectedShortArray,
    shortListedPlan,
    setShortListedPlan,
    selectedPlan,
    setSelectedPlan,

    // Filter and sort state
    sortFiltersPayload,
    setSortFiltersPayload,
    selectedFilters,
    setSelectedFilters,

    // Layout state
    xAxis,
    setXAxis,

    // Handler functions
    handleBorPopup,
    handleSaveMoneyModal,
    onGrowthHandler,
    handleSplitTabbyPopup,
    quickFilterMasterIdHandler,
    quickFilterVisibiltyHandler,
    comparsionDetailsPopupHandler,
    insurerCertificateHandler,
    PolicyTermModalHandler,
    onLayoutHandler,
    onFiltersChangeHandler,
  };
};
