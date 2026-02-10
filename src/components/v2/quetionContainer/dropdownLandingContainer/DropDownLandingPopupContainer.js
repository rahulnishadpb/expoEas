// packages and third party libarary
import React, {useEffect, useMemo, useState} from 'react';
import {
  View,
  Text,
  Keyboard,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {myAccountQuestion} from '../../myAccount/Reducer';
import {indivisuallScreenQuetion} from '../Reducer';
import DropDownLandingPopup from '../queTypes/dropDown/DropDownLandingPopup';
import {fetchOptions} from '../api/quetionApiCall';
import {useIsFocused} from '@react-navigation/native';
import {quoteScreenQuestion} from '../../../../../Reducer';
import Skeleton from '../../../../common/v2/skeleton/Skeleton';
import QuickSuggestionLandingPopup from '../quickSuggestion/QuickSuggestionLandingPopup';
import createStyles from './style';
import StorageUtils from '../../../../utilities/StorageUtils';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import StorageKeys from '../../../../utilities/keys/StorageKeys';

const formatDateInYYYYMMDD = inputDate => {
  var dateParts = inputDate.split('/');
  var year = dateParts[2];
  var month = dateParts[1];
  var day = dateParts[0];

  // Pad month and day with leading zeros if needed
  if (month.length < 2) {
    month = '0' + month;
  }
  if (day.length < 2) {
    day = '0' + day;
  }
  // var inputDate = '12/04/2023';
  // var outputDate = formatDate(inputDate); // outputDate will be '20230412'
  return year + month + day;
};

// Example usage:

const DropDownLandingPopupContainer = ({
  title = `Search your Car’s Brand`,
  field = null,
  currentIndex,
  showIndividualFields = false,
  currentPayloadIds = [],
  from = null,
  disabled = false,
  isErrorOccured,
  errorOccuredMessage,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const [state, setState] = useState({isChevronDown: true});
  const [Option, setOption] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [countryProductId, setCountryProductId] = useState(null);
  const [isErrorOccuredNew, setIsErrorOccuredNew] = useState(false);
  const [valueStringIntoObject, setValueStringIntoObject] = useState(null);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const isFocused = useIsFocused();
  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else if (from == 'quote') {
      return dispatch(quoteScreenQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };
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
  let refetchDependsOn = (
    field.dependsOn && field?.dependsOn.length > 0 ? field.dependsOn : []
  ).map(depend => {
    return states[depend];
  });

  useEffect(() => {
    setIsErrorOccuredNew(isErrorOccured);
  }, [isErrorOccured]);
  useEffect(() => {
    dispatcher({isError: isErrorOccuredNew});
  }, [isErrorOccuredNew]);

  useEffect(() => {
    isFocused && dependFetchOptionHandler();
  }, [...refetchDependsOn, isFocused]);
  useEffect(() => {
    Option.length > 0 && convertValueStringIntoObject();
  }, [Option.length, states?.[field?.fieldId]?.id]);
  useEffect(() => {
    isFocused &&
      (() => {
        let countryProductId = StorageUtils.getDataFromStorage(
          StorageKeys.COUNTRYPRODUCT_ID,
        );
        if (countryProductId) {
          setCountryProductId(countryProductId);
        }
      })();
  }, [isFocused]);
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        // inputRef.current.blur()
        // Keyboard.dismiss()

        setKeyboardVisible(false); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  const getDropDownValueHandler = value => {
    setIsErrorOccuredNew(false);
    if (value[field.fieldId]?.id || value[field.fieldId]?.name) {
      let updatedState = {};

      if (updatedState.isChevronDown) {
        delete updatedState.isChevronDown;
      }
      if (props.nextJsonHandler) {
        updatedState = {
          ...states,
          ...state,
          ...value,
          isError: false,
          isSubmitHit: false,
          isBackButtonPressed: false,
          ...(showIndividualFields && {currentIndex: currentIndex}),
        };
        props.nextJsonHandler(updatedState);
        dispatcher(updatedState);
      } else {
        updatedState = {
          ...states,
          ...state,
          ...value,
          isError: false,
          isSubmitHit: false,
          isBackButtonPressed: false,
          ...(showIndividualFields && {currentIndex: currentIndex + 1}),
        };
        dispatcher(updatedState);
      }
    }

    setState({...state, ...value});
  };

  const dependFetchOptionHandler = async (retry = 1) => {
    setIsLoading(true);
    if (!field.fetch) {
      setIsLoading(false);
      if (field.fetchOptions.isKeyValueAreInUse) {
        let newRes =
          field.values &&
          field.values.length > 0 &&
          field.values.map(item => {
            return {
              ...item,
              name: item[field.fetchOptions.valueKey],
              id: item[field.fetchOptions.idKey],
            };
          });
        setOption(newRes);
      } else if (!('isKeyValueAreInUse' in field.fetchOptions)) {
        setOption(field.values);
      }

      return setIsLoading(false);
    }
    let fetchOption = {...field.fetchOptions};
    let dependsOn = [...fetchOption.url.split('/:')];
    dependsOn.shift();

    field.dependsOn && field.dependsOn.length > 0
      ? field.dependsOn.map(depend => {
          fetchOption = {
            ...fetchOption,
            url:
              depend === 'dateOfBirth'
                ? fetchOption.url.replace(
                    ':' + depend,
                    ValidationUtils.checkValueExists(states[depend]?.id)
                      ? formatDateInYYYYMMDD(states[depend].id)
                      : states[depend] && states[depend] != 'NA'
                      ? formatDateInYYYYMMDD(states[depend])
                      : states[depend] == 'NA'
                      ? ''
                      : ':' + depend,
                  )
                : fetchOption.url.replace(
                    ':' + depend,
                    ValidationUtils.checkValueExists(states[depend]?.id)
                      ? states[depend].id
                      : states[depend] && states[depend] != 'NA'
                      ? states[depend]
                      : states[depend] == 'NA'
                      ? ''
                      : ':' + depend,
                  ),
          };
        })
      : dependsOn.map(depend => {
          fetchOption = {
            ...fetchOption,
            url:
              depend === 'dateOfBirth'
                ? fetchOption.url.replace(
                    ':' + depend,
                    ValidationUtils.checkValueExists(states[depend]?.id)
                      ? formatDateInYYYYMMDD(states[depend].id)
                      : states[depend] && states[depend] != 'NA'
                      ? formatDateInYYYYMMDD(states[depend])
                      : states[depend] == 'NA'
                      ? ''
                      : ':' + depend,
                  )
                : fetchOption.url.replace(
                    ':' + depend,
                    ValidationUtils.checkValueExists(states[depend]?.id)
                      ? states[depend].id
                      : states[depend] && states[depend] != 'NA'
                      ? states[depend]
                      : states[depend] == 'NA'
                      ? ''
                      : ':' + depend,
                  ),
          };
        });

    let cachedData = StorageUtils.getDataFromStorage(fetchOption.url);

    if (cachedData) {
      // Use cached data
      console.log('Using cached data:', cachedData);
      if (fetchOption.isKeyValueAreInUse) {
        cachedData =
          cachedData &&
          cachedData.length > 0 &&
          cachedData.map(item => {
            return {
              ...item,
              name: item[fetchOption.valueKey],
              id: item[fetchOption.idKey],
            };
          });
      }
      setIsLoading(false);

      return setOption(cachedData || []);
    } else {
      fetchOptions(fetchOption || {}, props.refUrl)
        .then(async res => {
          if (fetchOption.isKeyValueAreInUse) {
            res =
              res &&
              res.length > 0 &&
              res.map(item => {
                return {
                  ...item,
                  name: item[fetchOption.valueKey],
                  id: item[fetchOption.idKey],
                };
              });
          }
          setIsLoading(false);
          let expireInMinutes = 5;
          StorageUtils.saveDataToStorage(
            fetchOption.url,
            res,
            expireInMinutes,
          );
          setOption(res || []);
          if (retry <= 2 && (!res || res.length == 0)) {
            dependFetchOptionHandler(retry + 1);
          }
          console.log('HITTIU', res);
        })
        .catch(err => {
          setIsLoading(false);
          console.log(err, 'Fetch Error');
          retry < 2 && dependFetchOptionHandler(retry + 1);
        });
    }
  };
  const currentlySelectedCardPresshanlder = () => {
    if (props.nextJsonHandler) {
      let updatedState = {...states};
      Object.keys(updatedState).map(key => {
        if (!currentPayloadIds.includes(key) && key !== 'currentIndex') {
          delete updatedState[key];
        }
      });
      props.nextJsonHandler(updatedState);

      dispatcher({
        ...states,
        isBackButtonPressed: false,
        isError: false,
        isSubmitHit: false,
        isBackButtonPressed: false,
        currentIndex: states.currentIndex ? states.currentIndex : 1,
      });
    } else {
      dispatcher({
        ...states,
        isError: false,
        isSubmitHit: false,
        isBackButtonPressed: false,
        currentIndex: states.currentIndex ? states.currentIndex + 1 : 1,
      });
    }
  };
  const onContinuePressHandler = () => {
    if (props.from == 'quote' && props?.onProceedHandler) {
      props?.onProceedHandler();
    } else {
      dispatcher({isSubmitHit: true});

      dispatcher({
        isContinueSubmit: states.isContinueSubmit
          ? states.isContinueSubmit + 1
          : 1,
      });
      if (!states.isError && valueStringIntoObject) {
        currentlySelectedCardPresshanlder();
        dispatcher({isContinueHit: 0});
      }
    }
  };

  let isTermJourney = countryProductId == 5;

  const convertValueStringIntoObject = () => {
    let value = states?.[field?.fieldId] || {};
    if (isTermJourney) {
      setValueStringIntoObject(value);
    } else if (
      typeof value === 'object' &&
      !Array.isArray(value) &&
      value !== null
    ) {
      value =
        (Option &&
          Option.length > 0 &&
          Option.find(op => op.id == value?.id || op.name == value?.name)) ||
        {};

      setValueStringIntoObject(value);
    } else if (
      typeof value !== 'object' &&
      !Array.isArray(value) &&
      value !== null
    ) {
      value =
        (Option &&
          Option.length > 0 &&
          Option.find(op => op.id == value || op.name == value)) ||
        {};

      // delete value.img;
      setValueStringIntoObject(value);
    }
  };
  let isPresentInOption =
    isTermJourney ||
    (Option &&
      Option.length > 0 &&
      Option.find(op => op.name == valueStringIntoObject?.name));
  return (
    <View>
      {isLoading ? (
        <Skeleton type={'dropdown'} />
      ) : (
        <View>
          <View>
            <View style={style.subTitleContainer}>
              {showIndividualFields && (
                <Text numberOfLines={4} style={style.subTitle}>
                  {title ||
                    (field.fieldId == 'makeId' && 'Search your Car’s Brand')}
                </Text>
              )}
            </View>
            <View>
              {Option &&
                Option.length > 8 &&
                showIndividualFields &&
                valueStringIntoObject && (
                  <DropDownLandingPopup
                    {...props}
                    title={field.fieldId}
                    countryProductId={countryProductId}
                    showCompoundlabel={title}
                    keyboardType={field.attributes.keyboardType}
                    value={isPresentInOption && (valueStringIntoObject || {})}
                    getValue={getDropDownValueHandler}
                    optionData={Option}
                    isTermJourney={isTermJourney}
                    showIndividualFields={showIndividualFields}
                    field={field}
                    from={from}
                  />
                )}
            </View>
          </View>
          <View>
            {Option && Option.length > 0 && states.isChevronDown && (
              <QuickSuggestionLandingPopup
                field={field}
                value={valueStringIntoObject || {}}
                optionData={Option}
                title={field.fieldId}
                from={from}
                getValue={getDropDownValueHandler}
              />
            )}
          </View>
          {isErrorOccuredNew &&
            errorOccuredMessage !== '' &&
            errorOccuredMessage !== null && (
              <View>
                <Text
                  style={style.errorMessage}>{`${errorOccuredMessage}`}</Text>
              </View>
            )}
        </View>
      )}
    </View>
  );
};

export default React.memo(DropDownLandingPopupContainer);
