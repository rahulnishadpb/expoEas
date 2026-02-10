import React, {useEffect, useState} from 'react';
import {View, Text} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import InputMultiText from '../inputTerm/InputMultiText';
import ValidationUtils from '../../../../../utilities/ValidationUtils';


const CompoundInputText = ({
  field = null,
  prefilledLength = 1,
  getPayload = () => {},
  onChangeHanlder = () => {},
  value,
  isPrimary = false,
  showDeleteButton = true,
  ...props
}) => {
  const [state, setState] = useState({});
  useEffect(() => {
    setState({[field.fieldId]: value});
  }, [value]);
  const dispatch = useDispatch();
  const states = useSelector(state => state.myaccount);

  return (
    <View style={{marginVertical: 10}}>
      <InputMultiText
        from={props.from}
        field={field}
        placeholder={field.attributes.placeholder}
        keyboardType={field.attributes.keyboardType}
        title={field.label}
        value={
          ValidationUtils.checkValueExists(state[field.fieldId]?.id)
            ? state[field.fieldId]?.value
            : state[field.fieldId]
        }
        isPrimary={isPrimary}
        showDeleteButton={showDeleteButton}
        deleteHandler={field => {
          props.deleteHandler(field, 0);
        }}
        disabled={true}
        isSubmitHit={states.isSubmitHit}
        isMulti={true}
        onChangeHanlder={onChangeHanlder}
      />
    </View>
  );
};

export default CompoundInputText;
