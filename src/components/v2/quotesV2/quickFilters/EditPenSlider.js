import {View, Dimensions} from 'react-native';
import React, {useEffect, useState, useCallback} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {getFiltersDataAPICall} from '../api/filterApiCall';
import PBSliderV2 from '../../../../common/slider/PBSliderV2';
import {quoteScreenQuestion} from '../../../../../Reducer';
import StorageUtils from '../../../../utilities/StorageUtils';
import ValidationUtils from '../../../../utilities/ValidationUtils';

const RenderSliderComponent = ({
  singleFilter,
  filterSortMasterId,
  sliderMaxValue,
  sliderMinValue,
  sortFiltersPayload,
  onFiltersChangeHandler,
  width,
  countryProductId,
}) => {
  let step = 1;
  let unit = 'AED';
  switch (singleFilter.filterSortMasterId) {
    case 1:
      step = 1;
      break;
    case 5:
      if (countryProductId === 2) {
        step = 25000;
        unit = '$';
      } else if (countryProductId === 1) {
        step = 100;
      } else {
        step = 50000;
      }
      break;
    default:
      step = 1;
      break;
  }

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
          sortFiltersPayload.filters.find(
            item => item.filterSortMasterId === singleFilter.filterSortMasterId,
          )?.values[0] || 0,
          10,
        )}
        minimumValue={sliderMinValue?.[filterSortMasterId]}
        unit={unit}
        uniqueKey={singleFilter.filterSortMasterId}
      />
    </View>
  );
};

const EditPenSlider = ({
  enquiryId,
  enquiries,
  quotes,
  refUrl,
  countryProductId,
  ...props
}) => {
  const globalStateAPIWrapperReducer = useSelector(
    state => state.APIWrapperReducer,
  );
  const globalStateFilter = useSelector(
    state => state.APIWrapperReducer.fetchedFilters,
  );
  const globalStateQuotes = useSelector(
    state => state.APIWrapperReducer.quotes,
  );

  const [sliderMaxValue, setSliderMaxValue] = useState({});
  const [sliderMinValue, setSliderMinValue] = useState({});
  const [selectedFilterResponse, setSelectedFilterResponse] = useState(null);
  const [sortFiltersPayload, setSortFiltersPayload] = useState({});
  const dispatch = useDispatch();
  const {width} = Dimensions.get('window');
  useEffect(() => {
    if (enquiries?.enquiries?.[0]) {
      setSortFiltersPayload({
        enquiryId: enquiryId,
        filters: [...enquiries.enquiries[0].filters],
        sorts: [...enquiries.enquiries[0].sorts],
      });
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

  const getFilterData = useCallback(
    async payload => {
      const {
        url,
        params = null,
        refUrl: refUrlParam,
        filterSortMasterId,
        fieldType,
      } = payload;
      try {
        const maxCacheAgeInMinutes = 5; // 1 hours
        const cachedData = StorageUtils.getDataFromStorage(url);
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
        const response = await getFiltersDataAPICall(url, params, refUrlParam);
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
    },
    [getMaxMinOfSlider],
  );
  const urlAndParamsBuilderGetFilterData = useCallback(
    selectedFilters => {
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
                ? typeof getValueFromEnquiriesOrState(key) === 'object' &&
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
    },
    [
      globalStateAPIWrapperReducer,
      enquiryId,
      getFilterData,
      getValueFromEnquiriesOrState,
      refUrl,
    ],
  );

  const onFiltersChangeHandler = (
    operationTypeDisplayName,
    fieldType,
    key,
    value,
  ) => {
    let tempSortFiltersPayload = {...sortFiltersPayload};
    let filters = [...tempSortFiltersPayload.filters];
    let sorts = [...tempSortFiltersPayload.sorts];
    if (operationTypeDisplayName === 'Sort') {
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
              newFilterValue = filter.values?.map(val => `${val}`);

              if (filter.values.includes(`${value}`)) {
                newFilterValue = filter.values.filter(
                  val => val !== `${value}`,
                );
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
  const getValueFromEnquiriesOrState = useCallback(
    key => {
      // Will be usefull in future
      let value =
        (ValidationUtils.checkValueExists(
          globalStateAPIWrapperReducer[key]?.id,
        ) &&
          globalStateAPIWrapperReducer[key]?.id) ||
        (ValidationUtils.checkValueExists(globalStateAPIWrapperReducer[key]) &&
          globalStateAPIWrapperReducer[key]) ||
        (ValidationUtils.checkValueExists(
          enquiries?.enquiries?.[0]?.cache?.[key]?.id,
        ) &&
          enquiries?.enquiries?.[0]?.cache?.[key]?.id) ||
        (ValidationUtils.checkValueExists(
          enquiries?.enquiries?.[0]?.cache[key],
        ) &&
          enquiries?.enquiries?.[0]?.cache[key]) ||
        (ValidationUtils.checkValueExists(
          enquiries?.enquiries?.[0]?.[key]?.id,
        ) &&
          enquiries?.enquiries?.[0]?.[key]?.id) ||
        (ValidationUtils.checkValueExists(enquiries?.enquiries?.[0]?.[key]) &&
          enquiries?.enquiries?.[0]?.[key]) ||
        null;
      if (key === 'insurerIds' && value === null) {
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
    },
    [
      globalStateAPIWrapperReducer,
      globalStateQuotes,
      enquiries,
      dispatch,
      setValueFromEnquiries,
    ],
  );
  const setValueFromEnquiries = key => {
    dispatch(
      quoteScreenQuestion({
        [key]: enquiries.enquiries[0].cache[key] || enquiries.enquiries[0][key],
      }),
    );
  };
  const getMaxMinOfSlider = (filterSortMasterId, filterResponse) => {
    let newSliderMaxValue = null;
    let newSliderMinValue = null;
    if (countryProductId === 1 && filterResponse?.idvSlider) {
      newSliderMaxValue =
        filterResponse.idvSlider[filterResponse.idvSlider.length - 1]?.id;
      newSliderMinValue = filterResponse.idvSlider[0]?.id;
    } else if (countryProductId !== 1) {
      if (filterResponse.length > 0) {
        newSliderMaxValue = filterResponse[filterResponse.length - 1].id;
        newSliderMinValue = filterResponse[0].id;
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
  return (
    <View>
      {globalStateFilter?.map((singleFilter, i) => {
        // Only show slider filters
        if (singleFilter?.fieldType !== 'slider') {
          return null;
        }
        return (
          <View key={i}>
            {selectedFilterResponse?.[singleFilter.filterSortMasterId] &&
              singleFilter &&
              (
                selectedFilterResponse?.[singleFilter.filterSortMasterId]
                  ?.idvSlider ||
                selectedFilterResponse?.[singleFilter.filterSortMasterId]
              ).length > 0 && (
                <RenderSliderComponent
                  singleFilter={singleFilter}
                  filterSortMasterId={singleFilter.filterSortMasterId}
                  sliderMaxValue={sliderMaxValue}
                  sliderMinValue={sliderMinValue}
                  sortFiltersPayload={sortFiltersPayload}
                  onFiltersChangeHandler={onFiltersChangeHandler}
                  width={width}
                  countryProductId={countryProductId}
                />
              )}
          </View>
        );
      })}
    </View>
  );
};

export default EditPenSlider;
