import React, {useEffect, useState, useMemo} from 'react';
import {Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import StartEndInput from '../startEndInput/StartEndInput';
import ButtonsCheckout from '../../../../../common/v2/button/ButtonsCheckout';
import createStyles from './style';
import validate from '../../../../../utilities/Utils2';
import ValidationUtils from '../../../../../utilities/ValidationUtils';

const StartEndDateContainer = ({
  title = 'DOB',
  field = null,
  value = null,
  getValue = value => value,
  useAsCalender = false,
  isBackButtonPressed = false,
  from = null,
  ...props
}) => {
  const [isSubmitHit, setIsSubmitHit] = useState(0);
  const [fields, setFields] = useState(null);
  const [errorFields, setErrorFields] = useState({});
  const [errorMsg, setErrorMsg] = useState('');
  const style = useMemo(() => createStyles(), []);
  useEffect(() => {
    let newFields = field;
    newFields['childs'] = newFields.keysArr.map(field => {
      return {
        ...field,
        validations: newFields.validations.map((validation, i) => ({
          ...validation,
          errorMessage: validation.errorMessage.replace(
            'Trip Dates',
            `${field.label}`,
          ),
        })),
        constraints:
          field.fieldId == 'travelStartDate'
            ? null
            : {
                equations: [
                  {
                    equation: 'isAnnualTrip !== 1',
                    keys: [
                      {
                        type: 'number',
                        key: 'isAnnualTrip',
                      },
                    ],
                    id: 'eq1',
                  },
                ],
                masterEquation: 'eq1',
              },
      };
    });

    console.log(newFields, 'newFields');
    setFields(newFields);
  }, [field]);

  const dispatch = useDispatch();
  const states = useSelector(state => state.quetion);
  const currentIndex = states.currentIndex;
  const formatValue = value => {
    let newValue = '';
    if (typeof value === 'object') {
      newValue = ValidationUtils.checkValueExists(value?.id) ? value?.id : value;
    } else {
      newValue = value;
    }
    return newValue;
  };
  const onProceedPressHandler = async (updatedState = {}) => {
    try {
      let globalState = {...states, ...updatedState};
      const params = {};
      const errorFields = {};
      setErrorMsg('');
      fields.childs
        .filter(field => isConstraintsFullfilledType6(field))
        .map(field => {
          if (field.fieldType !== 'viewMoreCheckbox') {
            let value = ValidationUtils.checkValueExists(globalState[field.fieldId])
              ? formatValue(globalState[field.fieldId])
              : null;
            if (field.fieldId === 'travelEndDate') {
              field.validations = field.validations.map(validation => {
                if (validation.type == 'range') {
                  return {
                    ...validation,
                    min: states['travelStartDate'] || validation.min,
                  };
                } else {
                  return validation;
                }
              });
            }
            let errorMessage = validate(value, field.validations);

            if (!errorMessage) {
              params[field.fieldId] = value;
              if (field.fieldId === 'isWhatsappEnabled' && value === 1) {
                params['altMobileNumber'] = globalState['altMobileNumber'];
              }
            } else {
              setErrorMsg(errorMessage);
              errorFields[field.fieldId] = errorMessage;
              setErrorFields(errorFields);
              return errorFields;
            }
          }
        });
      if (Object.keys(errorFields).length == 0) {
        setIsSubmitHit(isSubmitHit + 1);

        let updatedState = {currentIndex: states.currentIndex + 1};
        dispatch(
          indivisuallScreenQuetion({
            ...updatedState,
            isError: false,
            isSubmitHit: false,
            isBackButtonPressed: false,
          }),
        );
        getValue({
          [fields.fieldId]: [
            ...fields.childs.filter(field =>
              isConstraintsFullfilledType6(field),
            ),
          ],
        });
      } else {
        getValue({[fields.fieldId]: []});
      }

      console.log(errorFields, errorMsg, 'errorMsgerrorMsgerrorMsg');
    } catch (error) {
      console.log(error, 'errorMsg11');
    }
  };

  const isConstraintsFullfilledType6 = (field, fields = null) => {
    // fields is not null when it check for valid current index
    let constraints = null;
    if (field.fieldType == 'compound') {
      let fields = field.fields;
      fields.map(field => {
        constraints = field.constraints;
      });
    } else {
      constraints = field.constraints;
    }

    if (!constraints) {
      return true;
    }
    let {masterEquation, equations} = constraints;
    let availableValueObj = {};
    let Statetemp = {...states};
    let tempObj2 = {};
    equations.map(equation => {
      equation.keys.map(key => {
        if (!availableValueObj[key.key]) {
          availableValueObj[key.key] =
            Statetemp[key.key] &&
            (Statetemp[key.key].id || Statetemp[key.key].id == 0
              ? Statetemp[key.key].id
              : Statetemp[key.key] || null);
        }
      });
    });
    let eq2 = false;
    equations = equations.map(equation => {
      Object.entries(availableValueObj).map((entry, i) => {
        if (i == 0) {
          eq2 = equation.equation.split(`${entry[0]}`).join(`${entry[1]}`);
        } else {
          eq2 = eq2.split(`${entry[0]}`).join(`${entry[1]}`);
        }
        equation = {...equation, equation: eq2};
      });
      return equation;
    });

    equations
      .map(equation => {
        equation = {[equation.id]: eval(equation.equation)};
        return equation;
      })
      .map(enquation => {
        tempObj2 = {...tempObj2, ...enquation};
      });

    Object.entries(tempObj2).map(entry => {
      masterEquation = masterEquation.split(`${entry[0]}`).join(`${entry[1]}`);
    });
    return eval(masterEquation);
  };
  return (
    <View>
      <View style={{height: '85%'}}>
        {fields?.childs &&
          fields.childs.length > 0 &&
          fields.childs
            .filter((field, i, array) => {
              field = {...field, fieldId: field.name};
              return isConstraintsFullfilledType6(field);
            })
            .map((field, i, array) => {
              field = {...field, fieldId: field.name};
              return (
                <StartEndInput
                  errorMsg={errorFields[field.fieldId]}
                  isSubmitHit={isSubmitHit}
                  field={field}
                  placeholder={field.attributes.placeholder}
                  title={field.label}
                  key={`${field.label}` + field.attributes.placeholder + i}
                  currentIndex={i}
                  value={states[field.fieldId]}
                  isBackButtonPressed={states.isBackButtonPressed}
                  useAsCalender={i == 0 ? true : states[array[0].name]}
                  disabled={
                    field.fieldId === 'travelEndDate'
                      ? !states['travelStartDate']
                      : false
                  }
                  onProceedPressHandler={
                    array.length - 1 == i ? onProceedPressHandler : null
                  }
                />
              );
            })}
      </View>
      <View style={{alignItems: 'center'}}>
        <Text style={style.errorMessage}>{errorMsg}</Text>
      </View>
      <View>
        <ButtonsCheckout
          onPress={() => {
            onProceedPressHandler();
          }}
          title={'Continue'}
        />
      </View>
    </View>
  );
};

export default StartEndDateContainer;
