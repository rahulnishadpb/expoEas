import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import React, {useEffect, useMemo, useState, useCallback} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import OutlineButton from '../../checkout/buttons/OutlineButton';
import {getFiltersDataAPICall, submitFilter} from '../api/filterApiCall';
import PBSliderV2 from '../../../../common/slider/PBSliderV2';
import {fetchEnquiries, fetchQuotes} from '../../../../../Actions';
import {Enquiries_Url} from '../../../../utilities/Url';
import {quoteScreenQuestion} from '../../../../../Reducer';
import FiltersDropdown from '../filtersdropdown/FiltersDropdown';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import CheckboxRadioFilters from '../../../../common/v2/checkboxV2/CheckboxRadioFilters';
import Strings from '../../../../utilities/Strings';
import {margin} from '../../../../utilities/Style';
import StorageUtils from '../../../../utilities/StorageUtils';
import ValidationUtils from '../../../../utilities/ValidationUtils';

const Filters = ({
  enquiryId,
  enquiries,
  quotes,
  refUrl,
  countryProductId,
  ...props
}) => {
  const Colors = getColors();
  const globalStateAPIWrapperReducer = useSelector(
    state => state.APIWrapperReducer,
  );
  const globalStateFilter = useSelector(
    state => state.APIWrapperReducer.fetchedFilters,
  );
  const globalStateQuotes = useSelector(
    state => state.APIWrapperReducer.quotes,
  );
  const style = useMemo(() => createStyles(), []);
  const [selectedFilters, setSelectedFilters] = useState(null);
  const [sliderMaxValue, setSliderMaxValue] = useState({});
  const [sliderMinValue, setSliderMinValue] = useState({});
  const [selectedFilterResponse, setSelectedFilterResponse] = useState(null);
  const [sortFiltersPayload, setSortFiltersPayload] = useState({});
  const [
    invalidSortFilterMasterIdsByCountryProductId,
    setInvalidSortFilterMasterIdsByCountryProductId,
  ] = useState({
    1: null,
    2: null,
    3: [27],
    4: null,
  });

  const dispatch = useDispatch();
  const {width, height} = Dimensions.get('window');
  useEffect(() => {
    if (enquiries?.enquiries?.[0]) {
      setSortFiltersPayload({
        enquiryId: enquiryId,
        filters: [...enquiries.enquiries[0].filters],
        sorts: [...enquiries.enquiries[0].sorts],
      });
      console.log(enquiries?.enquiries, 'enquiries?.enquiries');
    }
  }, [enquiries, enquiryId]);

  useEffect(() => {
    const processFilters = () => {
      globalStateFilter?.map((singleFilter, i) => {
        if (singleFilter?.values) {
          setSelectedFilterResponse(prevState => ({
            ...prevState,
            [singleFilter.filterSortMasterId]: singleFilter?.values,
          }));
        } else {
          urlAndParamsBuilderGetFilterData(singleFilter);
        }
      });
    };
    processFilters();
  }, [globalStateFilter, urlAndParamsBuilderGetFilterData]);

  const getFilterData = async payload => {
    const {url, params = null, refUrl, filterSortMasterId, fieldType} = payload;
    try {
      const maxCacheAgeInMinutes = 5; // 1 hours

      const cachedData = StorageUtils.getDataFromStorage(url);
      console.log(cachedData, 'cachedData');

      if (cachedData) {
        let response = cachedData;
        setSelectedFilterResponse(prevState => ({
          ...prevState,
          [filterSortMasterId]: response,
        }));
        if (fieldType === 'slider') {
          getMaxMinOfSlider(filterSortMasterId, response);
        }

        return response;
      }
      const response = await getFiltersDataAPICall(url, params, refUrl);
      let newResponse = response;
      setSelectedFilterResponse(prevState => ({
        ...prevState,
        [filterSortMasterId]: newResponse,
      }));
      if (fieldType === 'slider') {
        getMaxMinOfSlider(filterSortMasterId, newResponse);
      }

      StorageUtils.saveDataToStorage(url, newResponse, maxCacheAgeInMinutes);
      return newResponse;
    } catch (error) {
      console.log(error, '11 error');
    }
  };
  const urlAndParamsBuilderGetFilterData = useCallback((selectedFilters) => {
    let params = null,
      url = selectedFilters.path;

    if (selectedFilters.path) {
      let isAvailableKeyinURLs = [];
      if (selectedFilters.depend || selectedFilters.params) {
        params = {};
        if (selectedFilters.depend) {
          for (let key of selectedFilters.depend) {
            if (selectedFilters.path.includes(key)) {
              isAvailableKeyinURLs.push(key);
            }
          }
        }
        if (selectedFilters.params) {
          for (let key of selectedFilters.params) {
            if (selectedFilters.path.includes(key)) {
              isAvailableKeyinURLs.push(key);
            }
            params[key] = globalStateAPIWrapperReducer[key] || null;
            params[key] = getValueFromEnquiriesOrState(key)
              ? typeof getValueFromEnquiriesOrState(key) == 'object' &&
                'id' in getValueFromEnquiriesOrState(key)
                ? getValueFromEnquiriesOrState(key).id
                : getValueFromEnquiriesOrState(key)
              : null;
          }
        }
      }
      if (
        selectedFilters.path.includes('$') ||
        selectedFilters.path.includes(':')
      ) {
        url = url;
        const promise = isAvailableKeyinURLs?.map(key => {
          return new Promise((resolve, reject) => {
            key === 'dateOfBirth'
              ? (() => {
                  url = url.replace(
                    ':' + key,
                    ValidationUtils.checkValueExists(
                      globalStateAPIWrapperReducer[key]?.id,
                    )
                      ? globalStateAPIWrapperReducer[key].id
                      : globalStateAPIWrapperReducer[key]
                      ? globalStateAPIWrapperReducer[key]
                      : ':' + key,
                  );
                  url = url.replace(
                    '$' + key,
                    ValidationUtils.checkValueExists(
                      globalStateAPIWrapperReducer[key]?.id,
                    )
                      ? globalStateAPIWrapperReducer[key].id
                      : globalStateAPIWrapperReducer[key]
                      ? globalStateAPIWrapperReducer[key]
                      : '$' + key,
                  );
                })()
              : (() => {
                  url = url.replace(
                    ':' + key,
                    ValidationUtils.checkValueExists(
                      globalStateAPIWrapperReducer[key]?.id,
                    )
                      ? globalStateAPIWrapperReducer[key].id
                      : globalStateAPIWrapperReducer[key]
                      ? globalStateAPIWrapperReducer[key]
                      : ':' + key,
                  );
                  url = url.replace(
                    '$' + key,
                    ValidationUtils.checkValueExists(
                      globalStateAPIWrapperReducer[key]?.id,
                    )
                      ? globalStateAPIWrapperReducer[key].id
                      : globalStateAPIWrapperReducer[key]
                      ? globalStateAPIWrapperReducer[key]
                      : '$' + key,
                  );
                })();
            return resolve();
          });
        });
        if (isAvailableKeyinURLs.length > 0) {
          Promise.all(promise)
            .then(res => {
              getFilterData({
                url,
                params,
                refUrl,
                filterSortMasterId: selectedFilters.filterSortMasterId,
              });
            })
            .catch(err => {
              console.log(err);
            });
        } else {
          const reg = /\$[\w-]+/g;

          url = url.replace(reg, enquiryId);
          getFilterData({
            url,
            params,
            refUrl,
            filterSortMasterId: selectedFilters.filterSortMasterId,
            fieldType: selectedFilters.fieldType,
          });
        }
      } else {
        getFilterData({
          url,
          params,
          refUrl,
          filterSortMasterId: selectedFilters.filterSortMasterId,
          fieldType: selectedFilters.fieldType,
        });
      }
    }
  }, [globalStateAPIWrapperReducer, enquiryId, getFilterData, getValueFromEnquiriesOrState, refUrl]);
  const onFilterApplyHandler = async () => {
    try {
      // Show loading state
      props.onHeaderBackHandler();
      
      const response = await submitFilter(sortFiltersPayload, refUrl);
      
      if (response && response.success) {
        let quoteParams = {
          enquiryId: enquiryId,
        };
        let enquiriesParams = {
          enquiryIds: [enquiryId],
        };
        // Fetch updated data
        dispatch(
          fetchEnquiries({
            method: 'POST',
            url: Enquiries_Url,
            refUrl,
            params: enquiriesParams,
            countryProductId,
          }),
        );
        
        dispatch(fetchQuotes({quoteParams, countryProductId, refUrl}));
        
        // Update local state immediately for better UX
        if (enquiries?.enquiries?.[0]) {
          const updatedEnquiries = {
            ...enquiries,
            enquiries: enquiries.enquiries.map((enquiry, index) => 
              index === 0 
                ? { ...enquiry, filters: sortFiltersPayload.filters, sorts: sortFiltersPayload.sorts }
                : enquiry
            )
          };
          
          // Dispatch updated enquiries to store
          dispatch(
            quoteScreenQuestion({
              enquiries: updatedEnquiries,
            })
          );
        }
      }
    } catch (err) {
      console.log('Filter application error:', err);
      // Reopen filter modal on error
      props.onHeaderBackHandler();
    }
  };

  const onFilterResetHandler = async () => {
    try {
      let resetPayload = {
        enquiryId: enquiryId,
        filters: [],
        sorts: [],
      };
      
      const response = await submitFilter(resetPayload, refUrl);
      
      if (response && response.success) {
        let quoteParams = {
          enquiryId: enquiryId,
        };
        let enquiriesParams = {
          enquiryIds: [enquiryId],
        };
        
        // Fetch updated data
        dispatch(
          fetchEnquiries({
            method: 'POST',
            url: Enquiries_Url,
            refUrl,
            params: enquiriesParams,
            countryProductId,
          }),
        );
        
        dispatch(fetchQuotes({quoteParams, countryProductId, refUrl}));
        
        // Update local state immediately
        if (enquiries?.enquiries?.[0]) {
          const updatedEnquiries = {
            ...enquiries,
            enquiries: enquiries.enquiries.map((enquiry, index) => 
              index === 0 
                ? { ...enquiry, filters: [], sorts: [] }
                : enquiry
            )
          };
          
          dispatch(
            quoteScreenQuestion({
              enquiries: updatedEnquiries,
            })
          );
        }
        
        // Close filter modal
        props.onHeaderBackHandler();
      }
    } catch (err) {
      console.log('Filter reset error:', err);
    }
  };
  const onFiltersChangeHandler = (
    operationTypeDisplayName,
    fieldType,
    key,
    value,
  ) => {
    let tempSortFiltersPayload = {...sortFiltersPayload};
    let filters = [...tempSortFiltersPayload.filters];
    let sorts = [...tempSortFiltersPayload.sorts];
    if (operationTypeDisplayName == 'Sort') {
      sorts = [
        {
          filterSortMasterId: +value,
        },
      ];
    } else {
      if (filters.find(filter => filter.filterSortMasterId === key)) {
        filters = filters?.map(filter => {
          if (filter.filterSortMasterId === key) {
            if (fieldType === 'radio' || fieldType === 'slider') {
              return {...filter, values: [`${value}`]};
            } else {
              let newFilterValue = [...filter.values];
              newFilterValue = filter.values?.map(value => `${value}`);

              if (filter.values.includes(`${value}`)) {
                newFilterValue = filter.values.filter(val => val != `${value}`);
              } else {
                newFilterValue.push(`${value}`);
              }
              return {...filter, values: newFilterValue};
            }
          }
          return filter;
        });
      } else {
        filters.push({
          filterSortMasterId: key,
          values: [`${value}`],
        });
      }
    }
    filters = filters.filter(item => item.values.length > 0);
    tempSortFiltersPayload = {
      ...tempSortFiltersPayload,
      enquiryId,
      filters: filters,
      sorts: sorts,
    };
    console.log(tempSortFiltersPayload);
    setSortFiltersPayload(tempSortFiltersPayload);
  };
  const getValueFromEnquiriesOrState = key => {
    // Will be usefull in future
    let value =
      (ValidationUtils.checkValueExists(globalStateAPIWrapperReducer[key]?.id) &&
        globalStateAPIWrapperReducer[key]?.id) ||
      (ValidationUtils.checkValueExists(globalStateAPIWrapperReducer[key]) &&
        globalStateAPIWrapperReducer[key]) ||
      (ValidationUtils.checkValueExists(enquiries?.enquiries?.[0]?.cache?.[key]?.id) &&
        enquiries?.enquiries?.[0]?.cache?.[key]?.id) ||
      (ValidationUtils.checkValueExists(enquiries?.enquiries?.[0]?.cache[key]) &&
        enquiries?.enquiries?.[0]?.cache[key]) ||
      (ValidationUtils.checkValueExists(enquiries?.enquiries?.[0]?.[key]?.id) &&
        enquiries?.enquiries?.[0]?.[key]?.id) ||
      (ValidationUtils.checkValueExists(enquiries?.enquiries?.[0]?.[key]) &&
        enquiries?.enquiries?.[0]?.[key]) ||
      null;
    if (key == 'insurerIds' && value == null) {
      let newInsurerIds = [];
      globalStateQuotes?.map(item => {
        item.quotes?.map(singleQuote => {
          if (!newInsurerIds.includes(singleQuote.providerId)) {
            newInsurerIds.push(singleQuote.providerId);
          }
        });
      });

      value = [...newInsurerIds];
    }
    setValueFromEnquiries(key);
    return value;
  };
  const setValueFromEnquiries = key => {
    dispatch(
      quoteScreenQuestion({
        [key]: enquiries.enquiries[0].cache[key] || enquiries.enquiries[0][key],
      }),
    );
  };
  const getMaxMinOfSlider = (filterSortMasterId, selectedFilterResponse) => {
    let newSliderMaxValue = null;
    let newSliderMinValue = null;
    if (countryProductId == 1 && selectedFilterResponse?.idvSlider) {
      newSliderMaxValue =
        selectedFilterResponse.idvSlider[
          selectedFilterResponse.idvSlider.length - 1
        ]?.id;
      newSliderMinValue = selectedFilterResponse.idvSlider[0]?.id;
    } else if (countryProductId != 1) {
      if (selectedFilterResponse.length > 0) {
        newSliderMaxValue =
          selectedFilterResponse[selectedFilterResponse.length - 1].id;
        newSliderMinValue = selectedFilterResponse[0].id;
      }
    }
    setSliderMaxValue(prevState => ({
      ...prevState,
      [filterSortMasterId]: newSliderMaxValue,
    }));
    setSliderMinValue(prevState => ({
      ...prevState,
      [filterSortMasterId]: newSliderMinValue,
    }));
  };
  const RenderFiltersAndSortsResponseComponent = ({
    singleFilter,
    fieldType,
    label,
    filterSortMasterId,
    ...props
  }) => {
    let step = 1;
    let unit = 'AED';
    switch (singleFilter.filterSortMasterId) {
      case 1:
        step = 1;
        break;
      case 5:
        if (countryProductId == 2) {
          step = 25000;
          unit = '$';
        } else if (countryProductId == 1) {
          step = 100;
        } else {
          step = 50000;
        }

        break;

      default:
        step = 1;
        break;
    }
    switch (fieldType) {
      case 'radio':
      case 'checkbox':
        return (
          <View
            style={{
              flexDirection: 'row',
              width: width * 0.95,
              justifyContent: 'flex-start',
              flexWrap: 'wrap',
            }}>
            {(selectedFilterResponse?.[filterSortMasterId] &&
            Array.isArray(selectedFilterResponse[filterSortMasterId])
              ? selectedFilterResponse?.[filterSortMasterId]
              : []
            )?.map((value, i) => {
              let values = [];
              if (singleFilter.operationTypeDisplayName == 'Sort') {
                values = [
                  sortFiltersPayload['sorts']?.[0]?.filterSortMasterId || [],
                ];
              } else {
                values.push(
                  ...(sortFiltersPayload['filters'].find(
                    item =>
                      item.filterSortMasterId ===
                      singleFilter.filterSortMasterId,
                  )?.values || []),
                );
              }
              values = values?.map(value => +value);
              return (
                <TouchableOpacity
                  onPress={() => {
                    onFiltersChangeHandler(
                      singleFilter.operationTypeDisplayName,
                      singleFilter.fieldType,
                      singleFilter.filterSortMasterId,
                      value.id,
                    );
                  }}
                  key={value.name}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    // width: '45%',
                    ...margin('2.5%', '2.5%', '2.5%', 0),
                  }}>
                  <CheckboxRadioFilters
                    getValue={item => {
                      onFiltersChangeHandler(
                        singleFilter.operationTypeDisplayName,
                        singleFilter.fieldType,
                        singleFilter.filterSortMasterId,
                        value.id,
                      );
                    }}
                    value={values.includes(value.id)}
                    {...(singleFilter?.fieldType === 'radio' && {
                      isCircular: true,
                    })}
                    label={value.name}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        );

      case 'multiSelectRadio':
        return (
          <View indicatorStyle={'black'}>
            {selectedFilterResponse?.[filterSortMasterId]?.map((value, i) => {
              let values = [];
              if (singleFilter.operationTypeDisplayName == 'Sort') {
                values = [
                  sortFiltersPayload['sorts']?.[0]?.filterSortMasterId || [],
                ];
              } else {
                values.push(
                  ...(sortFiltersPayload['filters'].find(
                    item =>
                      item.filterSortMasterId ===
                      singleFilter.filterSortMasterId,
                  )?.values || []),
                );
              }

              values = value?.values?.find(item => {
                if (
                  values.find(
                    singleFiltervalue => singleFiltervalue.id == value.id,
                  )?.values[0] == item.id
                ) {
                  return item;
                }
              });
              return (
                <View key={i}>
                  <FiltersDropdown
                    placeholder={value.name}
                    getValue={item => {
                      onFiltersChangeHandler(
                        singleFilter.operationTypeDisplayName,
                        singleFilter.fieldType,
                        singleFilter.filterSortMasterId,
                        {id: value.id, value: item.id},
                      );
                    }}
                    value={values}
                    options={value.values}
                  />
                </View>
              );
            })}
          </View>
        );

      default:
        return (
          <View style={{width: width * 0.9}}>
            <PBSliderV2
              maximumValue={sliderMaxValue?.[filterSortMasterId]}
              onSlidingStart={value => {
                onFiltersChangeHandler(
                  singleFilter.operationTypeDisplayName,
                  singleFilter.fieldType,
                  singleFilter.filterSortMasterId,
                  value,
                );
              }}
              step={step}
              onValueChange={value => {
                onFiltersChangeHandler(
                  singleFilter.operationTypeDisplayName,
                  singleFilter.fieldType,
                  singleFilter.filterSortMasterId,
                  value,
                );
              }}
              selectedValue={parseInt(
                sortFiltersPayload['filters'].find(
                  item =>
                    item.filterSortMasterId === singleFilter.filterSortMasterId,
                )?.values[0] || 0,
              )}
              minimumValue={sliderMinValue?.[filterSortMasterId]}
              unit={unit}
              uniqueKey={singleFilter.filterSortMasterId}
            />
          </View>
        );
    }
  };
  return (
    <View style={style.screen1}>
      <TouchableOpacity
        activeOpacity={1}
        style={style.backdrop}
        onPress={() => {
          props.onHeaderBackHandler();
        }}
      />

      <View style={style.popupScreen}>
        <View style={style.grayBarContainer}>
          <View style={style.grayBar} />
        </View>
        <TouchableOpacity
          onPress={() => {
            props.onHeaderBackHandler();
          }}>
          <Text style={style.crossSection1}>✖</Text>
        </TouchableOpacity>
        <View style={style.titleContainer}>
          <Text style={style.selectedtext}>{Strings.FILTER_YOUR_SEARCH}</Text>
        </View>

        <View
          style={{
            marginVertical: '2.5%',
          }}>
          <View style={{height: Dimensions.get('screen').height * 0.5}}>
            <ScrollView
              indicatorStyle={'black'}
              // contentContainerStyle={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',alignItems:'center'}}
            >
              <View style={style.filtersContainer}>
                {globalStateFilter?.map((singleFilter, i) => {
                  let isOrangeDotVisible =
                    sortFiltersPayload?.filters?.find(
                      filter =>
                        filter.filterSortMasterId ===
                        singleFilter.filterSortMasterId,
                    ) ||
                    (singleFilter.displayName == 'Sort' &&
                      sortFiltersPayload?.sorts?.length > 0);
                  if (
                    invalidSortFilterMasterIdsByCountryProductId[
                      countryProductId
                    ]
                      ? !invalidSortFilterMasterIdsByCountryProductId[
                          countryProductId
                        ].includes(singleFilter.filterSortMasterId)
                      : singleFilter.path
                      ? !singleFilter.path.includes('null')
                      : true
                  ) {
                    return (
                      <View style={{marginVertical: '2.5%'}}>
                        <View style={{flexDirection: 'row'}}>
                          <Text style={style.displayNameText}>
                            {singleFilter?.displayName}
                          </Text>
                          {isOrangeDotVisible && (
                            <View style={style.orangeDot} />
                          )}
                        </View>
                        {selectedFilterResponse?.[
                          singleFilter.filterSortMasterId
                        ] &&
                          singleFilter &&
                          (
                            selectedFilterResponse?.[
                              singleFilter.filterSortMasterId
                            ]?.idvSlider ||
                            selectedFilterResponse?.[
                              singleFilter.filterSortMasterId
                            ]
                          ).length > 0 &&
                          RenderFiltersAndSortsResponseComponent({
                            singleFilter: singleFilter,
                            fieldType: singleFilter?.fieldType,
                            label: singleFilter?.displayName,
                            filterSortMasterId: singleFilter.filterSortMasterId,
                          })}
                      </View>
                    );
                  }
                })}
              </View>
            </ScrollView>
          </View>
        </View>

        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={{width: '75%', marginBottom: '2.5%'}}>
            <TouchableOpacity
              onPress={() => {
                onFilterApplyHandler();
              }}
              style={style.applyButtonContainer}>
              <Text style={style.applyButtonText}>Apply Filter</Text>
            </TouchableOpacity>
          </View>
          <View style={{width: '75%'}}>
            <OutlineButton
              onPress={() => {
                onFilterResetHandler();
              }}
              outlineTitleColor={Colors.BLUE1}
              outlineColor={Colors.TRANSPARENT}
              title={'Reset All'}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default Filters;
