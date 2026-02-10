import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import style from './style';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import {indivisuallScreenQuetion} from '../../Reducer';
import {quoteScreenQuestion} from '../../../../../../Reducer';
import UseError from '../../../../../utilities/customHooks/UseError';
import {fetchOptions} from '../../api/quetionApiCall';
import OptionCard from '../optionCard/OptionCard';
import Skeleton from '../../../../../common/v2/skeleton/Skeleton';
import createStyles from './style';
import ValidationUtils from '../../../../../utilities/ValidationUtils';

const CompundSelectionCardContainer = ({
  title = `Search your Car’s Brand`,
  field = null,
  showIndividualFields = false,
  value,
  from = null,
  nextJsonHandler = () => {},

  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const [Options, setOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [valueStringIntoObject, setValueStringIntoObject] = useState(null);
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const [isErrorOccured, setIsErrorOccured] = useState(false);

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
  useEffect(() => {
    dependFetchOptionHandler();
  }, []);
  useEffect(() => {
    setIsErrorOccured(props.isError);
  }, [props.isError]);

  const onSelectionCardHandler = value => {
    let updatedState = {
      ...states,
      [field.fieldId]: value,
      isError: false,
      isSubmitHit: false,
      isBackButtonPressed: false,
    };
    setTestValidations(field.validations);
    setTestValue(value);
    nextJsonHandler(value);
    setIsErrorOccured(false);
    dispatcher(updatedState);
  };

  const dependFetchOptionHandler = (retry = 1) => {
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

        setOptions(newRes);
      }
      setIsLoading(false);
      return;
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
                      : states[depend]
                        ? formatDateInYYYYMMDD(states[depend])
                        : ':' + depend,
                  )
                : fetchOption.url.replace(
                    ':' + depend,
                    ValidationUtils.checkValueExists(states[depend]?.id)
                      ? states[depend].id
                      : states[depend]
                        ? states[depend]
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
                      : states[depend]
                        ? formatDateInYYYYMMDD(states[depend])
                        : ':' + depend,
                  )
                : fetchOption.url.replace(
                    ':' + depend,
                    ValidationUtils.checkValueExists(states[depend]?.id)
                      ? states[depend].id
                      : states[depend]
                        ? states[depend]
                        : ':' + depend,
                  ),
          };
        });
    fetchOptions(fetchOption || {}, props.refUrl)
      .then(res => {
        setIsLoading(false);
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

        setOptions(res || []);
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
  };
  useEffect(() => {
    Options.length > 0 && convertValueStringIntoObject();
  }, [Options.length, states?.[field?.fieldId]?.id]);

  const convertValueStringIntoObject = () => {
    let value = states?.[field?.fieldId];
    if (typeof value === 'object' && !Array.isArray(value) && value !== null) {
      value =
        (Options &&
          Options.length > 0 &&
          Options.find(op => op.id == value?.id || op.name == value?.name)) ||
        {};
      setValueStringIntoObject(value);
    } else if (
      typeof value !== 'object' &&
      !Array.isArray(value) &&
      value !== null
    ) {
      value =
        (Options &&
          Options.length > 0 &&
          Options.find(op => op.id == value || op.name == value)) ||
        {};
      setValueStringIntoObject(value);
      delete value.img;
    }
  };

  return (
    <View>
      {!showIndividualFields && (
        <Text
          numberOfLines={4}
          style={[style.subTitle1, isErrorOccured && {color: 'red'}]}>
          {title}
        </Text>
      )}
      <View
        style={{
          flexDirection: 'row',
          width: '95%',
          marginHorizontal: '2.5%',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}>
        {Options && Options.length > 0 ? (
          Options.map((option, i) => {
            return (
              <TouchableOpacity
                onPress={() => onSelectionCardHandler(option)}
                style={{width: '40%'}}
                key={option.id}>
                <OptionCard
                  isActive={valueStringIntoObject?.id == option.id}
                  textCenter={true}
                  isError={isErrorOccured}
                  iconUrl={option.activeImg}
                  text={option.name}
                />
              </TouchableOpacity>
            );
          })
        ) : (
          <Skeleton type={'selectionCard'} />
        )}
      </View>
      {states.isError && (
        <View>
          <Text style={style.errorMessage}>{`${errorMessage}`}</Text>
        </View>
      )}
    </View>
  );
};

export default CompundSelectionCardContainer;
