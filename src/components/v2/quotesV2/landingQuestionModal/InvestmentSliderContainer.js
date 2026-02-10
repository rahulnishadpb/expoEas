import React, {useState, useEffect, useMemo} from 'react';
import PBSliderInvestmentV2 from '../../../../common/slider/PBSliderInvestmentV2';
import {getOptions} from '../api/quoteApiCall';
import {useIsFocused} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {myAccountQuestion} from '../../myAccount/Reducer';
import {quoteScreenQuestion} from '../../../../../Reducer';
import {indivisuallScreenQuetion} from '../../quetionContainer/Reducer';
import UseError from '../../../../utilities/customHooks/UseError';
import createStyles from './style';

const InvestmentSliderContainer = ({
  getValue = () => {},
  field,
  refUrl,
  enquiryId,
  from = null,
  isInvestmentInputDone,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [sliderProperties, setSliderProperties] = useState({
    max: 0,
    min: 0,
    step: 0,
    validations: [],
  });
  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else if (from == 'quote') {
      return dispatch(quoteScreenQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  useEffect(() => {
    if (isFocused && isInvestmentInputDone) {
      const {defaultValue, validations} = field;
      getValue({[field.fieldId]: {id: defaultValue, name: defaultValue}});
      dispatcher({[field.fieldId]: {id: defaultValue, name: defaultValue}});
      setTestValue(defaultValue);
      setTestValidations(validations);
    }
  }, [isFocused, field.defaultValue, isInvestmentInputDone]);

  useEffect(() => {
    const {
      sliderRange: {max, min, step},
      defaultValue,
      validations,
      label,
      fetch,
      fetchOptions,
      info,
    } = field;

    if (fetch) {
      let refererUrl = refUrl;
      getOptions(fetchOptions, refererUrl, enquiryId)
        .then(res => {
          if (res && Array.isArray(res)) {
            let newStep = res[1].id - res[0].id;
            let max = res[res.length - 1].id;
            let min = res[0].id;
            let newValidation = [
              ...validations,
              {
                type: 'range',
                min: min,
                max: max,
                errorMessage: `${info} should be between ${min} to ${max}`,
              },
            ];
            setSliderProperties({
              ...sliderProperties,
              min,
              max,
              step: newStep,
              validations: newValidation,
            });
          }
        })
        .catch(err => {
          console.log(err);
        });
    } else {
      setSliderProperties({...sliderProperties, max, min, validations, step});
    }
  }, [field]);

  const onValueChange = value => {
    getValue({[field.fieldId]: {id: value, name: value}});
    dispatcher({[field.fieldId]: {id: value, name: value}});
  };
  const {max, min, step, validations} = sliderProperties;
  const {defaultValue, label} = field;
  return (
    <PBSliderInvestmentV2
      selectedValue={defaultValue}
      step={step}
      minimumValue={min}
      maximumValue={max}
      validations={validations}
      label={label}
      onValueChange={onValueChange}
      isError={isError}
      errorMessage={errorMessage}
      {...props}
    />
  );
};

export default InvestmentSliderContainer;
