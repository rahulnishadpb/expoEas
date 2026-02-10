import React, {useEffect, useMemo, useState} from 'react';
import {View, Text} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import InputText from './InputText';
import UseError from '../../../../../utilities/customHooks/UseError';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
import ValidationUtils from '../../../../../utilities/ValidationUtils';


const InputMultiText = ({
  field = null,
  prefilledLength = 1,
  getPayload = () => {},
  ...props
}) => {
  const [allowedCurrentIndex, setAllowedCurrentIndex] = useState(
    prefilledLength - 1 || 0,
  );
  const [currentPayloadIdsExact, setcurrentPayloadIdsExact] = useState([]);
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  // const [state, setState] = useState({[title]: value ? `${value}` : ''});
  const dispatch = useDispatch();
  const Colors = getColors();
  const states = useSelector(state => state.myaccount);
  const style = useMemo(() => createStyles(), []);
  useEffect(() => {
    setAllowedCurrentIndex(prefilledLength - 1);
  }, [prefilledLength]);

  useEffect(() => {
    field.childs.map((field, i) => {
      if (allowedCurrentIndex >= i) {
        createPayloadForNextJson(field, 'push');
        //  getPayload(field?.fieldId);
      }
    });
  }, [allowedCurrentIndex]);

  useEffect(() => {
    if (currentPayloadIdsExact.length > 0) {
      dispatch(
        myAccountQuestion({
          ['memberEmailDetailsPayloadIds']: currentPayloadIdsExact,
        }),
      );
      // getPayload(currentPayloadIdsExact);
    }
  }, [currentPayloadIdsExact.length]);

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

    setAllowedCurrentIndex(allowedCurrentIndex - 1);
    createPayloadForNextJson(deltedField, 'pop');
    dispatch(
      myAccountQuestion({
        isError: false,
      }),
    );
  };
  const addHandler = () => {
    if (maxlength > allowedCurrentIndex + 1 && !states.isError) {
      setAllowedCurrentIndex(allowedCurrentIndex + 1);
      createPayloadForNextJson(field.childs[allowedCurrentIndex + 1], 'push');
    }
    dispatch(
      myAccountQuestion({
        isError: true,
      }),
    );
  };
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
  return (
    <View style={style.inputMainContainer}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Text style={{fontWeight: '500', fontSize: 16, marginVertical: 8}}>
          Email Address
        </Text>
        <TouchableOpacity
          onPress={() => {
            addHandler();
          }}
          style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text style={{fontSize: 24, fontWeight: '500', color: Colors.BLUE_D1}}>
            +{' '}
          </Text>
          <Text style={{fontSize: 16, marginTop: 4, color: Colors.BLUE_D1}}>
            Add
          </Text>
        </TouchableOpacity>
      </View>
      {props.parentFeild &&
        field.childs.map((field, i) => {
          console.warn(allowedCurrentIndex);
          if (allowedCurrentIndex >= i) {
            return (
              <View style={{marginVertical: 10}} key={i}>
                <InputText
                  from={props.from}
                  field={field}
                  placeholder={field.attributes.placeholder}
                  keyboardType={field.attributes.keyboardType}
                  title={field.label}
                  key={i}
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
                  disabled={
                    ValidationUtils.checkValueExists(states[field.fieldId]?.id) || i == 0
                  }
                  isSubmitHit={states.isSubmitHit}
                  isMulti={true}
                />
              </View>
            );
          }
        })}
    </View>
  );
};

export default InputMultiText;
