import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Dimensions,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {getFiltersDataAPICall, submitFilter} from '../api/filterApiCall';
import PBSliderV2 from '../../../../common/slider/PBSliderV2';
import {fetchEnquiries, fetchQuotes} from '../../../../../Actions';
import {Enquiries_Url} from '../../../../utilities/Url';
import {quoteScreenQuestion} from '../../../../../Reducer';
import CheckBoxV2 from '../../../../common/v2/checkboxV2/CheckBoxV2';
import InputText from '../../quetionContainer/queTypes/input/InputText';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import CheckboxRadioFilters from '../../../../common/v2/checkboxV2/CheckboxRadioFilters';
import StorageUtils from '../../../../utilities/StorageUtils';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import MiscUtils from '../../../../utilities/MiscUtils';
import EditPenSlider from './EditPenSlider';
let from = 'quote';
let previousCarValueField = {
  fieldId: 'carValue',
  fieldType: 'input',
  label: 'Enter your previous policy Car Value',
  info: 'Car Value',
  displayFormat: '',
  attributes: {
    keyboardType: 'numeric',
    required: false,
    disabled: false,
    placeholder: 'Car Value',
    minlength: 1,
    maxlength: 12,
    pattern: 'numeric',
    width: '50%',
  },
  validations: [
    {
      type: 'regex',
      pattern: '^[0-9]*$',
      errorMessage: 'Car Value is invalid',
    },
    {
      type: 'range',
      min: 1000,
      max: 100000,
      errorMessage: 'Car Value should be between 1000 to 100,000',
    },
  ],
  constraints: null,
};
let whichIdvcarValueTypeObj = {
  0: 'userEntered',
  1: 'recommendedCarValue',
  2: 'previousCarValue',
};
const QuickFilters = ({
  enquiryId,
  enquiries,
  quotes,
  refUrl,
  countryProductId,
  quickFilterVisibiltyHandler,
  quickFilterSortMasterId,
  setQuickFilterSortMasterId,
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
  const states = useSelector(state => {
    switch (from) {
      case 'My_Account':
        return state.myaccount;
      case 'quote':
        return state.APIWrapperReducer;

      default:
        return state.quetion;
    }
  });
  const style = useMemo(() => createStyles(), []);
  const [selectedFilters, setSelectedFilters] = useState(null);
  const [selectedFilterResponse, setSelectedFilterResponse] = useState([]);
  const [sortFiltersPayload, setSortFiltersPayload] = useState({});
  const [sliderMaxValue, setSliderMaxValue] = useState(null);
  const [sliderMinValue, setSliderMinValue] = useState(null);
  const [sliderSelectedValue, setSliderSelectedValue] = useState(null);
  const [userCarValue, setUserCarValue] = useState(0);
  const [whichIdvModeSelected, setWhichIdvModeSelected] = useState(null);
  const [isError, setIsError] = useState(false);

  const dispatch = useDispatch();
  useEffect(() => {
    setSortFiltersPayload({
      enquiryId: enquiryId,
      filters: [...enquiries.enquiries[0].filters],
      sorts: [...enquiries.enquiries[0].sorts],
    });
  }, []);

  useEffect(() => {
    selectedFilters?.values &&
      setSelectedFilterResponse(selectedFilters?.values);
    selectedFilters &&
      !selectedFilters?.values &&
      urlAndParamsBuilderGetFilterData(selectedFilters);
  }, [selectedFilters]);
  useEffect(() => {
    let selectedQuickFilter = globalStateFilter?.find((singleFilter, i) => {
      return singleFilter.filterSortMasterId == quickFilterSortMasterId;
    });
    console.log(selectedQuickFilter, 'selectedQuickFilter');
    selectedQuickFilter && setSelectedFilters(selectedQuickFilter);
  }, [globalStateFilter]);
  useEffect(() => {
    let sliderMaxValue = null;
    let sliderMinValue = null;
    if (countryProductId == 1 && selectedFilterResponse?.idvSlider) {
      sliderMaxValue =
        selectedFilterResponse.idvSlider[
          selectedFilterResponse.idvSlider.length - 1
        ]?.id;
      sliderMinValue = selectedFilterResponse.idvSlider[0]?.id;
    } else if (countryProductId != 1) {
      if (selectedFilterResponse.length > 0) {
        sliderMaxValue =
          selectedFilterResponse[selectedFilterResponse.length - 1].id;
        sliderMinValue = selectedFilterResponse[0].id;
      }
    }
    setSliderMaxValue(sliderMaxValue);
    setSliderMinValue(sliderMinValue);

    console.log(
      'selectedFilterResponse',
      sliderMaxValue,
      sliderMinValue,
      selectedFilterResponse,
    );
  }, [selectedFilterResponse]);
  useEffect(() => {
    if (selectedFilters && sortFiltersPayload) {
      setSliderSelectedValue(
        parseInt(
          sortFiltersPayload.filters.find(
            item =>
              item.filterSortMasterId === selectedFilters.filterSortMasterId,
          )?.values[0] || 0,
        ),
      );
      setUserCarValue(
        parseInt(
          sortFiltersPayload.filters.find(
            item =>
              item.filterSortMasterId === selectedFilters.filterSortMasterId,
          )?.values[0] || 0,
        ),
      );
    }
  }, [sortFiltersPayload, selectedFilters]);
  useEffect(() => {
    setIsError(states.isError);
  }, [states.isError]);

  const getFilterData = async payload => {
    const {url, params = null, refUrl} = payload;
    try {
      const maxCacheAgeInMinutes = 60; // 1 hours
      const cachedData = StorageUtils.getDataFromStorage(url);
      if (cachedData && cachedData) {
        let response = cachedData;
        setSelectedFilterResponse(response);
        return response;
      }
      const response = await getFiltersDataAPICall(url, params, refUrl);
      let newResponse = response;
      setSelectedFilterResponse(newResponse);

      StorageUtils.saveDataToStorage(url, newResponse, maxCacheAgeInMinutes);
      return response;
    } catch (error) {
      console.log(error, '11 error');
    }
  };
  const urlAndParamsBuilderGetFilterData = selectedFilters => {
    let params = null,
      url = selectedFilters.path;

    if (selectedFilters.path) {
      let isAvailableKeyinURls = [];
      if (selectedFilters.depend || selectedFilters.params) {
        params = {};
        if (selectedFilters.depend) {
          for (let key of selectedFilters.depend) {
            if (selectedFilters.path.includes(key)) {
              isAvailableKeyinURls.push(key);
            }
          }
        }
        if (selectedFilters.params) {
          for (let key of selectedFilters.params) {
            if (selectedFilters.path.includes(key)) {
              isAvailableKeyinURls.push(key);
            }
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
        const promise = isAvailableKeyinURls?.map(key => {
          return new Promise((resolve, reject) => {
            key === 'dateOfBirth'
              ? (() => {
                  url = url.replace(
                    ':' + key,
                    ValidationUtils.checkValueExists(
                      globalStateAPIWrapperReducer[key]?.id,
                    )
                      ? formatDateInYYYYMMDD(
                          globalStateAPIWrapperReducer[key].id,
                        )
                      : globalStateAPIWrapperReducer[key]
                      ? formatDateInYYYYMMDD(globalStateAPIWrapperReducer[key])
                      : ':' + key,
                  );
                  url = url.replace(
                    '$' + key,
                    ValidationUtils.checkValueExists(
                      globalStateAPIWrapperReducer[key]?.id,
                    )
                      ? formatDateInYYYYMMDD(
                          globalStateAPIWrapperReducer[key].id,
                        )
                      : globalStateAPIWrapperReducer[key]
                      ? formatDateInYYYYMMDD(globalStateAPIWrapperReducer[key])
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
        if (isAvailableKeyinURls.length > 0) {
          Promise.all(promise)
            .then(res => {
              getFilterData({url, params, refUrl});
            })
            .catch(err => {
              console.log(err);
            });
        } else {
          const reg = /\$[\w-]+/g;

          url = url.replace(reg, enquiryId);
          getFilterData({url, params, refUrl});
        }
      } else {
        getFilterData({url, params, refUrl});
      }
    }
  };
  const onFilterApplyHandler = () => {
    if (isError) {
      return;
    }
    submitFilter(sortFiltersPayload, refUrl)
      .then(res => {
        let quoteParams = {
          enquiryId: enquiryId,
        };
        let enquiriesParams = {
          enquiryIds: [enquiryId],
        };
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

        setQuickFilterSortMasterId(null);
        quickFilterVisibiltyHandler(false);
      })
      .catch(err => {
        console.log(err);
      });
  };

  const getValueFromEnquiriesOrState = key => {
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
    // Will be usefull in future
    dispatch(
      quoteScreenQuestion({
        [key]: enquiries.enquiries[0].cache[key] || enquiries.enquiries[0][key],
      }),
    );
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
  const onChooseYourCarValueChangeHandler = text => {
    let newSliderSelectedValue = +text;
    if (newSliderSelectedValue > sliderMaxValue) {
      setSliderSelectedValue(sliderMaxValue);
      setIsError(true);
    } else if (newSliderSelectedValue < sliderMinValue) {
      setSliderSelectedValue(sliderMinValue);
      setIsError(true);
    } else {
      setSliderSelectedValue(newSliderSelectedValue);
      setIsError(false);
    }
    setUserCarValue(newSliderSelectedValue);
  };
  const onChangePreviousHandler = value => {
    let newSliderSelectedValue = parseInt(
      value[previousCarValueField.label] -
        value[previousCarValueField.label] * 0.15,
    );
    if (newSliderSelectedValue > sliderMaxValue) {
      setSliderSelectedValue(sliderMaxValue);
    } else if (newSliderSelectedValue < sliderMinValue) {
      setSliderSelectedValue(sliderMinValue);
    } else {
      setSliderSelectedValue(newSliderSelectedValue);
    }
  };
  const whichIdvModeSelectedHandler = ({name, visible}) => {
    if (name == whichIdvcarValueTypeObj[1]) {
      if (
        enquiries?.enquiries?.[0]?.registrationYear?.id <
        new Date().getFullYear() - 2
      ) {
        let newCoverArrayForMode = [];
        globalStateQuotes?.map(item => {
          item.quotes?.map(singleQuote => {
            singleQuote.selection.cover &&
              newCoverArrayForMode.push(singleQuote.selection.cover);
          });
        });
        setSliderSelectedValue(MiscUtils.mode(newCoverArrayForMode));
      } else {
        setSliderSelectedValue(selectedFilterResponse?.recommendedIdv?.id);
      }
    }
    setWhichIdvModeSelected({[name]: visible});
  };
  const RenderPBSliderV2ByCountryProductId = () => {
    let step = 1;
    let unit = 'AED';
    switch (selectedFilters.filterSortMasterId) {
      case 1:
        step = 1;
        break;
      case 5:
        if (countryProductId == 2) {
          step = 25000;
          unit = '$';
        } else {
          step = 50000;
        }

        break;

      default:
        step = 1;
        break;
    }
    if (countryProductId == 1) {
      let newValidation = [
        ...previousCarValueField.validations.filter(
          validation => validation.type !== 'range',
        ),
      ];
      newValidation = [
        ...newValidation,
        {
          type: 'range',
          min: parseInt(sliderMinValue + sliderMinValue * 0.15),
          max: parseInt(sliderMaxValue + sliderMaxValue * 0.15),
          errorMessage: 'IDV value not in range',
        },
      ];
      previousCarValueField = {
        ...previousCarValueField,
        validations: [...newValidation],
      };
      console.log(previousCarValueField, 'previousCarValueField');
      return (
        <ScrollView
          indicatorStyle={'black'}>
          <EditPenSlider
            countryProductId={countryProductId}
            refUrl={refUrl}
            quotes={quotes}
            enquiryId={enquiryId}
            enquiries={enquiries}
            quickFilterSortMasterId={quickFilterSortMasterId}
            setQuickFilterSortMasterId={setQuickFilterSortMasterId}
            quickFilterVisibiltyHandler={quickFilterVisibiltyHandler}
          />
          <View style={style.ORTextContainer}>
            <View style={style.ORTextSubContainer}>
              <Text style={style.ORText}>OR</Text>
            </View>
            <View style={style.greylinev1} />
          </View>
          <View>
            <TouchableOpacity
              onPress={() => {
                whichIdvModeSelectedHandler({
                  name: whichIdvcarValueTypeObj[0],
                  visible: true,
                });
              }}
              style={
                whichIdvModeSelected &&
                whichIdvModeSelected[whichIdvcarValueTypeObj[0]]
                  ? style.recommededCarValueContainer
                  : style.recommededCarValueContainer2
              }>
              <View style={{width: '90%'}}>
                <Text style={style.recommededCarlabelText}>
                  Choose Your Car Value
                </Text>
              </View>
              <View style={{width: '10%'}}>
                <CheckBoxV2
                  value={
                    whichIdvModeSelected &&
                    whichIdvModeSelected[whichIdvcarValueTypeObj[0]]
                  }
                  isCircular={true}
                  countryProductId={countryProductId}
                />
              </View>
              {whichIdvModeSelected &&
                whichIdvModeSelected[whichIdvcarValueTypeObj[0]] && (
                  <View style={{width: '100%', marginVertical: '2.5%'}}>
                    <TextInput
                      onChangeText={text =>
                        onChooseYourCarValueChangeHandler(text)
                      }
                      keyboardType="numeric"
                      value={`${userCarValue}`}
                      style={style.chooseCarValue}
                    />
                    {isError && (
                      <View
                        style={{
                          marginVertical: '2.5%',
                          marginHorizontal: '2.5%',
                        }}>
                        <Text style={style.errorMessage}>
                          IDV value not in range
                        </Text>
                      </View>
                    )}
                  </View>
                )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                whichIdvModeSelectedHandler({
                  name: whichIdvcarValueTypeObj[1],
                  visible: true,
                });
              }}
              style={
                whichIdvModeSelected &&
                whichIdvModeSelected[whichIdvcarValueTypeObj[1]]
                  ? style.recommededCarValueContainer
                  : style.recommededCarValueContainer2
              }>
              <View style={{width: '90%'}}>
                <Text style={style.recommededCarlabelText}>
                  Recommended Car Value (
                  {selectedFilterResponse?.recommendedIdv?.name})
                </Text>
              </View>
              <View style={{width: '10%'}}>
                <CheckBoxV2
                  value={
                    whichIdvModeSelected &&
                    whichIdvModeSelected[whichIdvcarValueTypeObj[1]]
                  }
                  isCircular={true}
                  countryProductId={countryProductId}
                />
              </View>
            </TouchableOpacity>
            <View style={style.myCarValueContainer}>
              <TouchableOpacity
                onPress={() => {
                  whichIdvModeSelectedHandler({
                    name: whichIdvcarValueTypeObj[2],
                    visible:
                      !whichIdvModeSelected?.[whichIdvcarValueTypeObj[2]],
                  });
                }}>
                <Text style={style.text2}>What should be my Car Value?</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  whichIdvModeSelectedHandler({
                    name: whichIdvcarValueTypeObj[2],
                    visible:
                      !whichIdvModeSelected?.[whichIdvcarValueTypeObj[2]],
                  });
                }}
                style={style.chevronContainer}>
                <Image
                  style={{
                    height: 10,
                    width: 10,
                  }}
                  resizeMode="contain"
                  source={{
                    uri:
                      whichIdvModeSelected &&
                      !whichIdvModeSelected[whichIdvcarValueTypeObj[2]]
                        ? 'https://cdn.policybazaar.ae/pbuae/images/right-mobile-app-chevron.png'
                        : 'https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png',
                  }}
                />
              </TouchableOpacity>
              {whichIdvModeSelected &&
                whichIdvModeSelected[whichIdvcarValueTypeObj[2]] && (
                  <View style={{width: '95%', margin: '2.5%'}}>
                    <Text style={style.text1}>
                      Your Car value should be 15% less then your previous year
                      policy's car value. Refer to your previous car policy.
                    </Text>
                  </View>
                )}
              {whichIdvModeSelected &&
                whichIdvModeSelected[whichIdvcarValueTypeObj[2]] && (
                  <View style={{width: '100%'}}>
                    <InputText
                      from={from}
                      field={previousCarValueField}
                      placeholder={previousCarValueField.attributes.placeholder}
                      keyboardType={
                        previousCarValueField.attributes.keyboardType
                      }
                      getValue={value => onChangePreviousHandler(value)}
                      title={previousCarValueField.label}
                      value={states[previousCarValueField.fieldId]}
                      isSubmitHit={states.isSubmitHit}
                    />
                    {!states.isError &&
                      states[previousCarValueField.fieldId] && (
                        <View style={{marginTop: '-15%', marginBottom: '30%'}}>
                          <Text style={style.idvText}>
                            Your Current IDV will be updated to{' '}
                            {parseInt(
                              states[previousCarValueField.fieldId] -
                                states[previousCarValueField.fieldId] * 0.15,
                            )}
                          </Text>
                        </View>
                      )}
                  </View>
                )}
            </View>
          </View>
        </ScrollView>
      );
    } else if (countryProductId == 5) {
      console.log(selectedFilters.filterSortMasterId === 5, 'selectedFilters');

      return (
        <PBSliderV2
          maximumValue={sliderMaxValue}
          onValueChange={value => {
            onFiltersChangeHandler(
              selectedFilters.operationTypeDisplayName,
              selectedFilters.fieldType,
              selectedFilters.filterSortMasterId,
              value,
            );
          }}
          step={step}
          selectedValue={parseInt(
            sortFiltersPayload.filters.find(
              item =>
                item.filterSortMasterId === selectedFilters.filterSortMasterId,
            )?.values[0] || 0,
          )}
          minimumValue={sliderMinValue}
          unit="AED"
        />
      );
    } else {
      return (
        <PBSliderV2
          maximumValue={sliderMaxValue}
          onValueChange={value => {
            onFiltersChangeHandler(
              selectedFilters.operationTypeDisplayName,
              selectedFilters.fieldType,
              selectedFilters.filterSortMasterId,
              value,
            );
          }}
          step={step}
          selectedValue={parseInt(
            sortFiltersPayload.filters.find(
              item =>
                item.filterSortMasterId === selectedFilters.filterSortMasterId,
            )?.values[0] || 0,
          )}
          minimumValue={sliderMinValue}
          unit="AED"
        />
      );
    }
  };
  return (
    <View style={style.screen1}>
      <TouchableOpacity
        activeOpacity={1}
        style={style.backdrop}
        onPress={() => {
          setQuickFilterSortMasterId(null);
          quickFilterVisibiltyHandler(false);
        }}
      />
      <View style={style.popupScreen}>
        <View
          style={{
            marginHorizontal: '2.5%',
            marginVertical: '5%',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Text style={style.selectedtext}>
            {`${selectedFilters?.displayName}`}
          </Text>
          <CustomTooltip
            text={
              'It is the current valuation of the vehicle in the market. It is the maximum amount of compensation you can claim from the insurance company in the event of the complete loss of a vehicle due to an accident.'
            }>
            <Image
              style={[style.informationIcon, {tintColor: Colors.IC_BLUE}]}
              resizeMode="contain"
              source={require('../../../../assets/v2/information.png')}
            />
          </CustomTooltip>
        </View>
        <TouchableOpacity
          onPress={() => {
            setQuickFilterSortMasterId(null);
            quickFilterVisibiltyHandler(false);
          }}>
          <Text style={style.crossSection1}>✖</Text>
        </TouchableOpacity>

        <View>
          <View style={style.greylinev1} />
        </View>

        <View
          style={{
            marginVertical: '5%',
          }}>
          {['radio', 'checkbox'].includes(selectedFilters?.fieldType) && (
            <View>
              <Text style={style.selectedFilterText}>
                {selectedFilters?.displayName}
              </Text>
            </View>
          )}
          <View style={{height: Dimensions.get('screen').height * 0.5}}>
            {(Array.isArray(selectedFilterResponse)
              ? selectedFilterResponse && selectedFilterResponse.length > 0
              : typeof selectedFilterResponse === 'object'
              ? Object.keys(selectedFilterResponse).length > 0
              : selectedFilterResponse) &&
              (['radio', 'checkbox'].includes(selectedFilters?.fieldType) ? (
                <ScrollView
                  indicatorStyle={'black'}>
                  <View
                    style={{
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      width: '95%',
                      justifyContent: 'flex-start',
                      alignItems: 'center',
                    }}>
                    {selectedFilterResponse?.map((value, i) => {
                      let values = [];
                      if (selectedFilters.operationTypeDisplayName == 'Sort') {
                        values = [
                          sortFiltersPayload.sorts[0].filterSortMasterId ||
                            [],
                        ];
                      } else {
                        values.push(
                          ...(sortFiltersPayload.filters.find(
                            item =>
                              item.filterSortMasterId ===
                              selectedFilters.filterSortMasterId,
                          )?.values || []),
                        );
                      }
                      values = values?.map(value => +value);
                      return (
                        <TouchableOpacity
                          onPress={() => {
                            onFiltersChangeHandler(
                              selectedFilters.operationTypeDisplayName,
                              selectedFilters.fieldType,
                              selectedFilters.filterSortMasterId,
                              value.id,
                            );
                          }}
                          key={value.name}
                          style={{
                            marginBottom: '2.5%',
                            marginRight: '2.5%',
                          }}>
                          <CheckboxRadioFilters
                            getValue={item => {
                              onFiltersChangeHandler(
                                selectedFilters.operationTypeDisplayName,
                                selectedFilters.fieldType,
                                selectedFilters.filterSortMasterId,
                                value.id,
                              );
                            }}
                            value={values.includes(value.id)}
                            {...(selectedFilters?.fieldType === 'radio' && {
                              isCircular: true,
                            })}
                            label={value.name}
                          />
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </ScrollView>
              ) : (
                RenderPBSliderV2ByCountryProductId()
              ))}
          </View>
        </View>

        <View>
          <TouchableOpacity
            onPress={() => {
              onFilterApplyHandler();
            }}
            style={style.button}>
            <Text style={style.buttonText}>{'Apply'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default QuickFilters;
