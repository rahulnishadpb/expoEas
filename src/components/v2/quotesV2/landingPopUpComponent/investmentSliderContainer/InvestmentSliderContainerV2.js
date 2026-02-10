import React, {useState, useEffect, useMemo} from 'react';
import {useIsFocused} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import {quoteScreenQuestion} from '../../../../../../Reducer';
import {indivisuallScreenQuetion} from '../../../quetionContainer/Reducer';
import UseError from '../../../../../utilities/customHooks/UseError';
import PBSliderInvestmentV2 from '../../../../../common/slider/PBSliderInvestmentV3';
import {getOptions} from '../../api/quoteApiCall';
import createStyles from '../../landingQuestionModal/style';

const InvestmentSliderContainer = ({
  onSelection = () => {}, // Replacing getValue with onSelection
  field,
  refUrl,
  enquiryId,
  from = null,
  isInvestmentInputDone,
  value,
  setErrorFields,
  errorFields,
  ...props
}) => {
  const [errorMessage, setErrorMessage] = useState('');
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const [sliderProperties, setSliderProperties] = useState({
    max: 0,
    min: 0,
    step: 0,
    validations: [],
  });
  useEffect(() => {
    setErrorFields({...errorFields, [field.fieldId]: errorMessage});
  }, [errorMessage]);

  useEffect(() => {
    if (isFocused && (value === null || value === undefined)) {
      const {defaultValue, validations} = field;
      console.log(
        defaultValue?.id || defaultValue,
        'defaultValue?.id || defaultValue',
      );

      if (defaultValue?.id || defaultValue) {
        onSelection(defaultValue?.id || defaultValue);
      }
    }
  }, [isFocused]);

  useEffect(() => {
    const {sliderRange, validations, fetch, fetchOptions, info} = field;

    if (fetch) {
      getOptions(fetchOptions, refUrl, enquiryId)
        .then(res => {
          if (res && Array.isArray(res)) {
            let newStep = res[1].id - res[0].id;
            let max = res[res.length - 1].id;
            let min = res[0].id;
            let newValidation = [
              ...validations,
              {
                type: 'range',
                min,
                max,
                errorMessage: `${info} should be between ${min} to ${max}`,
              },
            ];
            setSliderProperties({
              min,
              max,
              step: newStep,
              validations: newValidation,
            });
          }
        })
        .catch(err => console.log(err));
    } else {
      setSliderProperties({...sliderProperties, ...sliderRange, validations});
    }
  }, [field]);

  const onValueChange = value => {
    onSelection(value);
  };
  return (
    <PBSliderInvestmentV2
      selectedValue={value || field.defaultValue}
      step={sliderProperties.step}
      minimumValue={sliderProperties.min}
      maximumValue={sliderProperties.max}
      validations={sliderProperties.validations}
      label={field.label}
      onSlidingComplete={onValueChange}
      setErrorMessage={setErrorMessage}
      {...props}
    />
  );
};

export default InvestmentSliderContainer;
