import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { indivisuallScreenQuetion } from './Reducer';
import { myAccountQuestion } from '../myAccount/Reducer';
import QuickSuggestion from './quickSuggestion/QuickSuggestion';
import MultiSelect from './queTypes/multiSelect/MultiSelect';
import { fetchOptions } from './api/quetionApiCall';
import ButtonWithStaticIcon from '../../../common/v2/button/Buttons';
import { quoteScreenQuestion } from '../../../../Reducer';
import { useIsFocused } from '@react-navigation/native';
import ButtonsCheckout from '../../../common/v2/button/ButtonsCheckout';
import { useMemo } from 'react';
import createStyles from './style';
import StorageUtils from '../../../utilities/StorageUtils';
import ValidationUtils from '../../../utilities/ValidationUtils';

function uniqueArray(array, key = 'id') {
  const arrayUniqueByKey = [
    ...new Map(array.map(item => [item[key], item])).values(),
  ];

  return arrayUniqueByKey;
}
const MultiDropdownContainer = ({
  title = `Search your Car’s Brand`,
  isMulti = true,
  field = null,
  currentIndex,
  showIndividualFields = false,
  currentPayloadIds = [],
  from = null,
  value = [],
  ...props
}) => {
  const [state, setState] = useState({ [field.fieldId]: [] });
  const dispatch = useDispatch();
  const [Option, setOption] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [countryProductId, setCountryProductId] = useState(null);
  const [valueStringIntoObject, setValueStringIntoObject] = useState(null);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const style = useMemo(() => createStyles(), []);
  const isFocused = useIsFocused();
  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({ ...params }));
    } else if (from == 'quote') {
      return dispatch(quoteScreenQuestion({ ...params }));
    } else {
      return dispatch(indivisuallScreenQuetion({ ...params }));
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
    Option.length > 0 && convertValueObjectIntoIdObjectArray();
  }, [Option.length, states?.[field?.fieldId]]);
  const getDropDownValueHandler = value => {
    if (Array.isArray(value[field.fieldId])) {
      dispatcher({ ...states, ...value });
      setState({ state, ...value });
    } else {
      let tempArray = [...state[field.fieldId]];
      !tempArray.find(id => id == value[field.fieldId]?.id) &&
        tempArray.push(value[field.fieldId]?.id);
      dispatcher({ ...states, [field.fieldId]: tempArray });
      setState({ state, [field.fieldId]: tempArray });
    }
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
    let fetchOption = { ...field.fetchOptions };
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
          let expireInMinutes = 5;
          StorageUtils.saveDataToStorage(fetchOption.url, res, expireInMinutes);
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
      let updatedState = { ...states };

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
    dispatcher({ isSubmitHit: true });
    dispatcher({
      isContinueSubmit: states.isContinueSubmit
        ? states.isContinueSubmit + 1
        : 1,
    });
    if (!states.isError && (state[field.fieldId].length || value.length)) {
      currentlySelectedCardPresshanlder();
    }
  };
  const convertValueObjectIntoIdObjectArray = () => {
    let value = states?.[field?.fieldId] || [];
    if (isTermJourney) {
      setValueStringIntoObject(value);
    } else if (value !== null && Array.isArray(value)) {
      value = value.map(singleValue => {
        if (
          singleValue &&
          typeof singleValue == 'object' &&
          'id' in singleValue
        ) {
          return singleValue.id;
        } else {
          return singleValue;
        }
      });

      setValueStringIntoObject(value);
    }
  };
  let isTermJourney = countryProductId == 5;
  let isPresentInOption = isTermJourney || valueStringIntoObject?.length > 0;
  console.warn(valueStringIntoObject, 'valueStringIntoObject');
  if (showIndividualFields) {
    return (
      <View>
        <View style={{ height: '94%' }}>
          <MultiSelect
            options={Option}
            title={title}
            field={field}
            value={isPresentInOption ? valueStringIntoObject : []}
            getValue={getDropDownValueHandler}
          />
          {states.isChevronDown &&
            showIndividualFields &&
            Option &&
            Option.length > 0 && (
              <QuickSuggestion
                optionData={Option}
                isMulti={isMulti}
                title={field.fieldId}
                value={states[field.fieldId] || []}
                getValue={getDropDownValueHandler}
              />
            )}
        </View>

        <View>
          <View
            style={{
              width: '90%',
              position: 'absolute',
              bottom: 0,
              right: '5%',
            }}>
            <ButtonsCheckout
              onPress={() => {
                onContinuePressHandler();
              }}
              title={field?.nextButton?.title || 'Continue'}
            />
          </View>
        </View>
      </View>
    );
  } else
    return (
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View style={{ width: '70%' }}>
          <MultiSelect
            options={Option}
            title={title}
            field={field}
            value={isPresentInOption ? valueStringIntoObject : []}
            getValue={getDropDownValueHandler}
          />
          {states.isChevronDown &&
            showIndividualFields &&
            Option &&
            Option.length > 0 && (
              <QuickSuggestion
                optionData={Option}
                isMulti={isMulti}
                title={field.fieldId}
                value={states[field.fieldId] || []}
                getValue={getDropDownValueHandler}
              />
            )}
        </View>

        <View
          style={{
            width: '30%',
            position: 'relative',
            bottom: '3.5%',
          }}>
          <View>
            <ButtonsCheckout
              onPress={() => {
                onContinuePressHandler();
              }}
              title={field?.nextButton?.title || 'Continue'}
            />
          </View>
        </View>
      </View>
    );
};

export default MultiDropdownContainer;
