import {
  Image,
  Keyboard,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import createStyles from './style';
import {SvgUri} from 'react-native-svg';
import {quotesEnquiry} from '../api/quoteApiCall';
import Strings from '../../../../utilities/Strings';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import {landingJsonForm} from './json/landingFormData';
import {quoteScreenQuestion} from '../../../../../Reducer';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import SelectableCards from '../landingPopUpComponent/selectableCards/SelectableCards';
import InvestmentSliderContainer from '../landingPopUpComponent/investmentSliderContainer/InvestmentSliderContainerV2';
import LandingQuestioncheckboxContainer from '../landingQuestioncheckboxContainer/LandingQuestioncheckboxContainer';
import SelectableCardsWithInput from '../landingPopUpComponent/selectableCardsWithInputs/SelectableCardsWithInput';
import Loader from '../../../../common/v2/loader/Loader';

let from = 'quote';
const LandingQuestionModal = ({
  enquiries,
  enquiryId,
  refUrl,
  countryProductId,
  handleLandingQuestionPopup,

  createDynamicPayload,
  setVisibility,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentField, setCurrentField] = useState(null);
  const [isForwardButtonEnabled, setIsForwardButtonEnabled] = useState(false);
  const [isBackwardButtonEnabled, setIsBackwardButtonEnabled] = useState(false);
  const [state, setState] = useState({});
  const [indivisuallState, setIndivisuallState] = useState({});
  const [valueSelectionCount, setValueSelectionCount] = useState(0);
  const [errorFields, setErrorFields] = useState({});
  const [isInvestmentInputDone, setIsInvestmentInputDone] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const dispatch = useDispatch();
  const globalState = useSelector(state => {
    switch (from) {
      case 'My_Account':
        return state.myaccount;
      case 'quote':
        return state.APIWrapperReducer;

      default:
        return state.quetion;
    }
  });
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
  useEffect(() => {
    // setCurrentField(landingJsonForm[+countryProductId].json[0]);
  }, []);
  useEffect(() => {
    setCurrentIndex(0);
  }, []);
  useEffect(() => {
    let currentField = landingJsonForm[+countryProductId].json.filter(field =>
      isConstraintsFullfilled(field, state, enquiries?.enquiries),
    )?.[currentIndex];
    if (currentField) {
      let field = landingJsonForm[+countryProductId].json.filter(field =>
        isConstraintsFullfilled(field, state, enquiries?.enquiries),
      )?.[currentIndex + 1];

      let isNewForwardButtonEnabled =
        field &&
        (state?.[currentField?.fieldId] &&
        typeof state?.[currentField?.fieldId] == 'object'
          ? ValidationUtils.checkValueExists(state?.[currentField?.fieldId]?.id)
          : ValidationUtils.checkValueExists(state?.[currentField?.fieldId]));
      console.log(state);
      setIsForwardButtonEnabled(isNewForwardButtonEnabled);

      setIsBackwardButtonEnabled(currentIndex > 0);
    }
  }, [state, currentIndex, currentField]);
  const onNextIndexPressHandler = (index, type) => {
    if (
      index >= 0 &&
      index <= landingJsonForm[+countryProductId].json.length - 1
    ) {
      type == '+'
        ? setCurrentIndex(prev => prev + 1)
        : setCurrentIndex(prev => prev - 1);
    }
  };

  const getDataType = value => {
    switch (typeof value) {
      case 'string':
        return 1;
      case 'number':
        return 2;
    }
  };

  const handleSubmit = async inputValues => {
    if (!inputValues) {
      return;
    }
    setIsLoading(true);
    setIsError(false);
    try {
      const body = {};
      Object.entries(inputValues)?.forEach(([key, value]) => {
        if (Array.isArray(value)) {
          body[key] = value?.map(item => {
            return ValidationUtils.checkValueExists(item?.id) ? item.id : item;
          });
        } else {
          body[key] = ValidationUtils.checkValueExists(value?.id)
            ? value.id
            : value;

          if (String(key).endsWith('DD')) {
            body[key] = {value: body[key], dataType: getDataType(body[key])};
          }
        }
      });
      const params = {
        enquiryId,
        ...body,
      };
      const response = await quotesEnquiry(params, refUrl);
      console.log('quotesEnquiry', response);
      //response.succes //
      if (response.success) {
        handleLandingQuestionPopup(false);
      }
    } catch (error) {
      setIsError(true);
      console.log(error, 'error at handleSubmit');
    } finally {
      setIsLoading(false);
    }
  };

  const selectionHandler = (field, value, array, extraValues) => {
    if (countryProductId === 5 || countryProductId === 4) {
      setIndivisuallState(prev => ({
        ...prev,
        [field.fieldId]: value,
        ...extraValues,
      }));
    } else {
      setState(prev => {
        const newState = {
          ...prev,
          [field.fieldId]: value,
          ...extraValues,
        };
        return newState;
      });
    }

    const updatedValue = {
      ...state,
      [field.fieldId]: value,
      ...extraValues,
    };
    if (countryProductId === 5 || countryProductId === 4) {
      return;
    }
    const fields = landingJsonForm[+countryProductId]?.json || [];
    // For now countryProductId 1 start
    const filteredFields = fields.filter(field =>
      isConstraintsFullfilled(field, updatedValue, enquiries?.enquiries),
    );
    array = filteredFields;
    console.log(array, currentIndex + 1, 'currentIndex');
    if (array.length <= currentIndex + 1) {
      dispatcher(updatedValue);
      handleSubmit(updatedValue);
    } else {
      setCurrentIndex(prev => prev + 1);
      setValueSelectionCount(prev => prev + 1);
    }
  };
  const RenderComponentByCountryProductId = ({
    field,
    countryProductId,
    array,
  }) => {
    const {fieldType} = field;
    switch (fieldType) {
      case 'checkbox':
        return (
          <LandingQuestioncheckboxContainer
            countryProductId={countryProductId}
            field={field}
            placeholder={field.attributes.placeholder}
            title={field.label}
            currentIndex={currentIndex}
            showIndividualFields={true}
            onSelection={(value, extraValues = {}) => {
              selectionHandler(field, value, array, extraValues);
            }}
            value={globalState[field.fieldId]}
            isSubmitHit={globalState.isSubmitHit}
            from={from}
            refUrl={refUrl}
          />
        );

      case 'slider/input':
        return (
          <View style={{marginBottom: '2.5%'}}>
            <InvestmentSliderContainer
              onSelection={(value, extraValues = {}) => {
                selectionHandler(field, value, array, extraValues);
              }}
              enquiryId={enquiryId}
              refUrl={refUrl}
              field={field}
              from={from}
              value={state[field.fieldId]}
              isInvestmentInputDone={isInvestmentInputDone}
              isPercentage={false}
              setErrorFields={setErrorFields}
              errorFields={errorFields}
            />
          </View>
        );
      case 'inputWithOptions':
        return (
          <SelectableCardsWithInput
            field={field}
            placeholder={field.attributes.placeholder}
            title={field.label}
            currentIndex={currentIndex}
            showIndividualFields={true}
            onSelection={(value, extraValues = {}) => {
              selectionHandler(field, value, array, extraValues);
            }}
            value={state[field.fieldId]}
            from={from}
            countryProductId={countryProductId}
          />
        );
      default:
        return (
          <SelectableCards
            field={field}
            placeholder={field?.attributes?.placeholder || ''}
            title={field.label}
            currentIndex={currentIndex}
            showIndividualFields={true}
            onSelection={(value, extraValues = {}) => {
              selectionHandler(field, value, array, extraValues);
            }}
            value={state[field.fieldId]}
            from={from}
            countryProductId={countryProductId}
          />
        );
    }
  };
  const renderHeader = ({
    isBackwardButtonEnabled,
    isForwardButtonEnabled,
    onNextIndexPressHandler,
    currentIndex,
  }) => (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <>
        <View style={style.headerContainer}>
          {isBackwardButtonEnabled ? (
            <TouchableOpacity
              onPress={() => onNextIndexPressHandler(currentIndex - 1, '-')}>
              <SvgUri
                style={style.arrowIcon}
                uri="https://cdnqa.policybazaar.ae/quote/new/src/assets/images/back.svg"
              />
            </TouchableOpacity>
          ) : (
            <View style={style.arrowIcon} />
          )}
          <View style={{width: '60%'}}>
            <Text style={style.headerText}>{Strings.NEED_SOME_MORE}</Text>
          </View>

          {isForwardButtonEnabled ? (
            <TouchableOpacity
              onPress={() => onNextIndexPressHandler(currentIndex + 1, '+')}>
              <SvgUri
                style={[style.arrowIcon, {transform: [{scaleX: -1}]}]}
                uri="https://cdnqa.policybazaar.ae/quote/new/src/assets/images/back.svg"
              />
            </TouchableOpacity>
          ) : (
            <View style={style.arrowIcon} />
          )}
        </View>
        {countryProductId === 4 && (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Image
              style={style.providerLogoImg}
              source={{
                uri: 'https://cdn.policybazaar.ae/pbuae/images/int-banner-mobile-app.png',
              }}
            />
            <Text style={style.lineText}>{Strings.ENTER_THE}</Text>
          </View>
        )}
      </>
    </TouchableWithoutFeedback>
  );

  const renderSubmitButton = (onPressHandler, disabled = false) => (
    <View>
      <TouchableOpacity
        disabled={disabled}
        onPress={onPressHandler}
        style={[style.premiumButton, disabled && {opacity: 0.5}]}>
        <Text style={style.premiumValueText}>{Strings.SUBMIT}</Text>
      </TouchableOpacity>
    </View>
  );
  const evaluateExpression = (equation, state, enquiries = null) => {
    // console.log('Dynamic Payload: 111',  enquiries?.enquiries?.[0]?.[field?.fieldId]);

    try {
      let expression = equation.replace(
        /\b([a-zA-Z_][a-zA-Z0-9_]*)\b/g,
        match => {
          if (Object.prototype.hasOwnProperty.call(state, match)) {
            let value = state[match];

            // Return the value correctly based on its type
            if (typeof value === 'boolean' || typeof value === 'number') {
              return value; // Keep booleans and numbers as is
            }
            if (typeof value === 'string') {
              return `"${value}"`; // Wrap strings in quotes
            }
            if (typeof value === 'object' && value !== null) {
              return value.hasOwnProperty('id')
                ? value.id
                : JSON.stringify(value);
            }

            return value; // Return valid values directly
          } else if (
            enquiries?.[0] &&
            Object.prototype.hasOwnProperty.call(enquiries?.[0], match)
          ) {
            let value = enquiries?.[0]?.[match];

            // Return the value correctly based on its type
            if (typeof value === 'boolean' || typeof value === 'number') {
              return value; // Keep booleans and numbers as is
            }
            if (typeof value === 'string') {
              return `"${value}"`; // Wrap strings in quotes
            }
            if (typeof value === 'object' && value !== null) {
              return value.hasOwnProperty('id')
                ? value.id
                : JSON.stringify(value);
            }

            return value; // Return valid values directly
          }

          return undefined; // 🚀 Keep unknown variables unchanged
        },
      );
      return new Function(`return ${expression};`)();
    } catch (error) {
      console.error('Error evaluating equation:', error);
      return false;
    }
  };

  const isConstraintsFullfilled = (field, state, enquiries = null) => {
    if (!field.constraints || !field.constraints.equations) return true;

    const {equations, masterEquation} = field.constraints;
    // Evaluate each equation and store results
    const results = equations.reduce((acc, eq) => {
      acc[eq.id] = evaluateExpression(eq.equation, state, enquiries);
      return acc;
    }, {});
    // Evaluate master equation using precomputed results
    return masterEquation ? evaluateExpression(masterEquation, results) : true;
  };

  const getDynamicPayload = (fields, state) => {
    return fields
      .filter(field =>
        isConstraintsFullfilled(field, state, enquiries?.enquiries),
      )
      .reduce((payload, field) => {
        payload[field.fieldId] =
          state[field.fieldId] !== null && state[field.fieldId] !== undefined
            ? state[field.fieldId]
            : null; // Populate with state values
        return payload;
      }, {});
  };

  const RenderView = useCallback(
    ({
      countryProductId,
      landingJsonForm,
      state,
      errorFields,
      isBackwardButtonEnabled,
      isForwardButtonEnabled,
      currentIndex,
      onNextIndexPressHandler,
    }) => {
      const fields = landingJsonForm[+countryProductId]?.json || [];
      // For now countryProductId 1 start
      const filteredFields = fields.filter(field =>
        isConstraintsFullfilled(field, state, enquiries?.enquiries),
      );
      const dynamicPayload = getDynamicPayload(filteredFields, state);
      const field = filteredFields[currentIndex];
      const array = filteredFields;
      const index = currentIndex;
      console.log('Filtered Fields:', filteredFields, index, errorFields);

      if (isLoading) {
        return <Loader isLoader={isLoading} />;
      }
      // For now countryProductId 1 end
      if (+countryProductId === 5 || +countryProductId === 4) {
        return (
          <View>
            {renderHeader({
              isBackwardButtonEnabled: false,
              isForwardButtonEnabled: false,
              onNextIndexPressHandler,
              currentIndex,
            })}
            {filteredFields.map((field, index, array) => {
              return (
                <View
                  style={[
                    style.mainContainer,
                    +countryProductId === 5 && {marginLeft: '10%'},
                  ]}
                  key={index}
                  >
                  <RenderComponentByCountryProductId
                    key={index}
                    countryProductId={countryProductId}
                    field={field}
                    array={array}
                    index={index}
                  />
                </View>
              );
            })}
          </View>
        );
      } else if (field) {
        return (
          <View>
            {renderHeader({
              isBackwardButtonEnabled,
              isForwardButtonEnabled,
              onNextIndexPressHandler,
              currentIndex,
            })}
            <View style={style.mainContainer}>
              <RenderComponentByCountryProductId
                key={index}
                countryProductId={countryProductId}
                field={field}
                array={array}
                index={index}
              />
            </View>
          </View>
        );
      }
    },
    [JSON.stringify(state), currentIndex],
  );
  const filteredFields = landingJsonForm[+countryProductId]?.json || []; // filteredFields for term and investiment only
  const dynamicPayload = getDynamicPayload(filteredFields, indivisuallState); // dynamicPayload for term and investiment only
  const isTermInvestmentJourney =
    +countryProductId === 5 || +countryProductId === 4;
  const isDisabled =
    Object.values(errorFields)
      .map(item => ValidationUtils.checkValueExists(item))
      .includes(true) ||
    Object.values(dynamicPayload)
      .map(item => ValidationUtils.checkValueExists(item))
      .includes(false);

  return (
    <>
      <RenderView
        countryProductId={countryProductId}
        landingJsonForm={landingJsonForm}
        state={state}
        globalState={globalState}
        errorFields={errorFields}
        isBackwardButtonEnabled={isBackwardButtonEnabled}
        isForwardButtonEnabled={isForwardButtonEnabled}
        currentIndex={currentIndex}
        onNextIndexPressHandler={onNextIndexPressHandler}
      />
      {isTermInvestmentJourney &&
        renderSubmitButton(() => handleSubmit(dynamicPayload), isDisabled)}
    </>
  );
};

export default LandingQuestionModal;
