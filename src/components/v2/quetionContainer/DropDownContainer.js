// packages and third party libarary
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Keyboard,
  TouchableOpacity,
  Image,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {myAccountQuestion} from '../myAccount/Reducer';
import {indivisuallScreenQuetion} from './Reducer';
import OptionCard from './queTypes/optionCard/OptionCard';
import DropDown from './queTypes/dropDown/DropDown';
import QuickSuggestion from './quickSuggestion/QuickSuggestion';
import ButtonWithStaticIcon from '../../../common/v2/button/Buttons';
import {fetchOptions} from './api/quetionApiCall';
import {useIsFocused} from '@react-navigation/native';
import {quoteScreenQuestion} from '../../../../Reducer';
import Skeleton from '../../../common/v2/skeleton/Skeleton';
import CustomTooltip from '../../../common/tooltip/CustomTooltip';
import {useMemo} from 'react';
import createStyles from './style';
import getColors from '../../../utilities/Color';
import {WebEngageManager} from '../../../config/analytics/WebEngageManager';
import StorageUtils from '../../../utilities/StorageUtils';
import ValidationUtils from '../../../utilities/ValidationUtils';
import Loader from '../../../common/v2/loader/Loader';
import StorageKeys from '../../../utilities/keys/StorageKeys';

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

const DropDownContainer = ({
  title = `Search your Car’s Brand`,
  field = null,
  currentIndex,
  showIndividualFields = false,
  currentPayloadIds = [],
  from = null,
  disabled = false,
  ...props
}) => {
  const Colors = getColors();
  const dispatch = useDispatch();
  const [state, setState] = useState({isChevronDown: true});
  const [Option, setOption] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [countryProductId, setCountryProductId] = useState(null);
  const [valueStringIntoObject, setValueStringIntoObject] = useState(null);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const style = useMemo(() => createStyles(), []);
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
    setIsReady(false);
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

      setOption(cachedData || []);
    } else {
      fetchOptions(fetchOption || {}, props.refUrl)
        .then(async res => {
          // res =
          //   res &&
          //   res.length > 0 &&
          //   res.filter(item => {
          //     if (item.hasOwnProperty('availableInEdata')) {
          //       return item.availableInEdata == 1 && item;
          //     } else {
          //       return item;
          //     }
          //   });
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
          let expireInMinutes = 60 * 24; // Minutes in 1 day;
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
    setIsReady(true);
  };
  const currentlySelectedCardPresshanlder = async () => {
    if (props.nextJsonHandler) {
      let updatedState = {...states};
      Object.keys(updatedState).map(key => {
        if (!currentPayloadIds.includes(key) && key !== 'currentIndex') {
          delete updatedState[key];
        }
      });
      await props?.nextJsonHandler(updatedState);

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
    const res = WebEngageManager();
    res?.JourneyTracking(field, valueStringIntoObject);
  };

  const onContinuePressHandler = async () => {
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
        await currentlySelectedCardPresshanlder();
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
  if (Option && Option.length <= 0 && !showIndividualFields) {
    return null;
  }

  const renderDropDown = () => {
    return <DropDown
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
              disabled={disabled}
              from={from}
        />
  }
  return (
    <View style={{flex: 1}}>
      {showIndividualFields && (
        <View style={style.subTitleContainer}>
          <Text numberOfLines={4} style={style.subTitle}>
            {title || (field.fieldId == 'makeId' && 'Search your Car’s Brand')}
          </Text>
        </View>
      )}
      {showIndividualFields && (
        <View style={style.subTitleContainer}>
          {field?.description && (
            <Text numberOfLines={4} style={style.subDescription}>
              {field.description}
            </Text>
          )}
          {field?.description && field?.info && (
            <CustomTooltip text={field?.info}>
              <Image
                style={[style.informationIcon, {tintColor: Colors.BLUE_D1}]}
                resizeMode="contain"
                source={require('../../../assets/v2/information.png')}
              />
            </CustomTooltip>
          )}
        </View>
      )}
      <View>
        {Option &&
        Option.length > 8 &&
        showIndividualFields &&
        valueStringIntoObject ? (
          <View
            style={{
              width: '90%',
              alignSelf: 'center',
            }}>
            {renderDropDown()}
          </View>
        ) : (
          !showIndividualFields &&
          valueStringIntoObject &&
          Option && (
            <View
              style={{
                width: '100%',
                alignSelf: 'center',
              }}>
               {renderDropDown()}
            </View>
          )
        )}
      </View>

      {from !== 'quote' &&
        states.isChevronDown &&
        showIndividualFields &&
        valueStringIntoObject &&
        Option &&
        Option.length > 10 &&
        isPresentInOption && (
          <View style={style.currentlySelectedCardContainer}>
            <View>
              <Text style={style.currentlySelected}>Currently selected</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                currentlySelectedCardPresshanlder();
              }}
              style={{
                width: '65%',
                marginHorizontal: '5%',
              }}>
              <OptionCard
                isActive={true}
                textCenter={
                  !!!(
                    valueStringIntoObject?.img &&
                    valueStringIntoObject?.img?.includes('svg')
                  )
                }
                iconUrl={valueStringIntoObject?.img}
                text={valueStringIntoObject?.name}
              />
            </TouchableOpacity>
          </View>
        )}
      {Option &&
        Option.length > 0 &&
        (Option.length > 8
          ? states.isChevronDown && showIndividualFields
          : showIndividualFields) && (
          <QuickSuggestion
            field={field}
            value={valueStringIntoObject || {}}
            optionData={Option}
            title={field.fieldId}
            from={from}
            getValue={getDropDownValueHandler}
          />
        )}
      {isLoading &&
        (showIndividualFields ? (
          <View style={{position: 'relative', bottom: '50%'}}>
            <Loader />
          </View>
        ) : (
          <Skeleton type={'dropdown'} />
        ))}

      {showIndividualFields && field.fieldId == 'income' && isTermJourney && (
        <KeyboardAvoidingView style={{flex: 1}} behavior={'height'}>
          <View
            style={{
              width: '90%',
              position: 'absolute',
              bottom: 0,
              right: '5%',
            }}>
            <ButtonWithStaticIcon
              onPress={() => {
                onContinuePressHandler();
              }}
              title={field?.nextButton?.title || 'Continue'}
            />
          </View>
        </KeyboardAvoidingView>
      )}
    </View>
  );
};

export default React.memo(DropDownContainer);
