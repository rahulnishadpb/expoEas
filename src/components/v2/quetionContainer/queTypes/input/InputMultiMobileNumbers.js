import React, {useEffect, useMemo, useState, TouchableOpacity} from 'react';
import {View, Text} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import InputMobileNumber from './InputMobileNumber';
import SecondaryMobileNumber from '../../../secondaryNumber/SecondaryMobileNumber';
import UseError from '../../../../../utilities/customHooks/UseError';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';

import Strings from '../../../../../utilities/Strings';
import ValidationUtils from '../../../../../utilities/ValidationUtils';

// import InputSecondaryNumber from './InputSecondaryNumber';

const InputMultiMobileNumbers = ({
  field = null,
  prefilledLength = 1,
  getPayload = () => {},
  ...props
}) => {
  const [allowedCurrentIndex, setAllowedCurrentIndex] = useState(
    prefilledLength - 1 || 0,
  );
  const [currentPayloadIdsExact, setcurrentPayloadIdsExact] = useState([]);
  const style = useMemo(() => createStyles(), []);
  const [deletedFieldIds, setDeletedFieldIds] = useState([]);
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const dispatch = useDispatch();
  const states = useSelector(state => state.myaccount);
  const [nextField, setNextField] = useState(null);
  const [isWhatappNumberEdit, setIsWhatappNumberEdit] = useState(0);
  const Colors = getColors();
  const WhatappNumberEditHandler = () => {
    setIsWhatappNumberEdit(isWhatappNumberEdit + 1);
  };
  useEffect(() => {
    setAllowedCurrentIndex(prefilledLength - 1);
  }, [prefilledLength]);
  useEffect(() => {
    field.childs.map((field, i) => {
      if (allowedCurrentIndex >= i) {
        createPayloadForNextJson(field, 'push');
      }
    });
  }, [allowedCurrentIndex]);

  useEffect(() => {
    if (currentPayloadIdsExact.length > 0) {
      dispatch(
        myAccountQuestion({
          ['memberMobileDetailsPayloadIds']: currentPayloadIdsExact,
        }),
      );
      //  getPayload(currentPayloadIdsExact);
    }
  }, [currentPayloadIdsExact.length]);
  const createPayloadForNextJson = (field, action) => {
    let currentPayloadIds = [...currentPayloadIdsExact];
    if (action == 'push' && !currentPayloadIds.includes(field.fieldId)) {
      currentPayloadIds.push(field.fieldId);
    } else if (action == 'pop' && currentPayloadIds.includes(field.fieldId)) {
      currentPayloadIds = currentPayloadIds.filter(id => id !== field.fieldId);
    }
    setcurrentPayloadIdsExact(currentPayloadIds);
    return currentPayloadIds;
  };

  const {label: title} = props.parentFeild;
  const onchangeTextHanlder = (text, name, field) => {
    setTestValidations(field.validations);
    setTestValue(text);
    dispatch(
      myAccountQuestion({
        [name]: text,
        isSubmitHit: false,
      }),
    );
  };
  let maxlength = field.childs.length;

  const deleteHandler = (deltedField, key) => {
    let delectedIdArray = [...states.delectedIdArray] || [];

    field.childs.map((field, i, fields) => {
      if (key <= i) {
        if (
          states[field.fieldId] &&
          ValidationUtils.checkValueExists(states[field.fieldId]?.id)
        ) {
          delectedIdArray.push(states[field.fieldId]?.id);
        }
        dispatch(
          myAccountQuestion({
            ['delectedIdArray']: [...new Set(delectedIdArray)],
          }),
        );
      }
    });
    let tempArray = [...field.childs];
    tempArray.findIndex(tempFeild => {
      return tempFeild.fieldId == deltedField.fieldId;
    });

    for (
      let index = tempArray.findIndex(tempFeild => {
        return tempFeild.fieldId == deltedField.fieldId;
      });
      index < tempArray.length;
      index++
    ) {
      !!tempArray[index + 1]
        ? onchangeTextHanlder(
            states[tempArray[index + 1]?.fieldId],
            tempArray[index].fieldId,
            tempArray[index + 1],
          )
        : onchangeTextHanlder('', tempArray[index].fieldId, tempArray[index]);
    }
    console.log('HIT 2', allowedCurrentIndex);

    setAllowedCurrentIndex(allowedCurrentIndex - 1);
    createPayloadForNextJson(deltedField, 'pop');
    dispatch(
      myAccountQuestion({
        isError: false,
      }),
    );
  };
  const addHandler = () => {
    if (maxlength > allowedCurrentIndex + 1) {
      setNextField(field.childs[allowedCurrentIndex + 1]);
      WhatappNumberEditHandler();
    }
  };

  const getOtpStatusValue = item => {
    if (maxlength > allowedCurrentIndex + 1 && item.IsSuccessfull) {
      createPayloadForNextJson(field.childs[allowedCurrentIndex + 1], 'push');
      setAllowedCurrentIndex(allowedCurrentIndex + 1);
    }
  };
  return (
    <View style={style.inputMainContainer}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Text style={style.mobileNoText}>{Strings.MOBILE_NUMBERS}</Text>
        <TouchableOpacity
          onPress={() => {
            addHandler();
          }}
          style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text
            style={{fontSize: 24, fontWeight: '500', color: Colors.BLUE_D1}}>
            +{' '}
          </Text>
          <Text style={{fontSize: 16, marginTop: 4, color: Colors.BLUE1}}>
            {Strings.ADD}
          </Text>
        </TouchableOpacity>
      </View>
      {props.parentFeild &&
        field.childs.map((field, i) => {
          return (
            allowedCurrentIndex >= i && (
              <View style={{marginVertical: 10}} key={i}>
                <InputMobileNumber
                  from={props.from}
                  field={field}
                  placeholder={field.attributes.placeholder}
                  keyboardType={field.attributes.keyboardType}
                  title={field.label}
                  value={
                    ValidationUtils.checkValueExists(states[field.fieldId]?.id)
                      ? states[field.fieldId]?.value
                      : states[field.fieldId]
                  }
                  isPrimary={i == 0}
                  showDeleteButton={i > 0}
                  deleteHandler={field => {
                    deleteHandler(field, i);
                  }}
                  disabled={true}
                  isSubmitHit={states.isSubmitHit}
                />
              </View>
            )
          );
        })}
      {isWhatappNumberEdit > 0 && (
        <SecondaryMobileNumber
          {...{
            placeholder: nextField.attributes.placeholder,
            keyboardType: nextField.attributes.keyboardType,
            getValue: getOtpStatusValue,
            ...props,
          }}
          title={nextField.label}
          field={nextField}
          WhatappNumberEditHandler={WhatappNumberEditHandler}
          isEdit={isWhatappNumberEdit}
          from={props.from}
          isMulti={true}
        />
      )}
    </View>
  );
};

export default InputMultiMobileNumbers;
