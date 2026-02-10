import React, {useRef, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';

import ButtonsCheckout from '../../../common/v2/button/ButtonsCheckout';
import style from './style';

import {useNavigation} from '@react-navigation/native';
import InputText from '../quetionContainer/queTypes/input/InputText';
import validate from '../../../utilities/Utils2';
import createStyles from './style';
import { useSelector } from 'react-redux';
import { useMemo } from 'react';

const field = {
  fieldId: 'email',
  trackingId: 'email',
  fieldType: 'input',
  dataType: 'string',
  changeEnquiry: false,
  label: 'Email Address',
  info: 'Email',
  displayFormat: '',
  attributes: {
    keyboardType: 'email-address',
    type: 'email',
    required: true,
    disabled: false,
    placeholder: 'Email',
  },
  validations: [
    {
      type: 'required',
      errorMessage: 'Email Address is required',
    },
    {
      type: 'regex',
      pattern:
        '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
      errorMessage: 'Email Address is invalid',
    },
  ],
  constraints: null,
};

const VerifyEmailScreen = ({getValue = () => {}, onClose}) => {
  const style = useMemo(() => createStyles(), []);
  const inputRef = useRef();
  const [email, setEmail] = useState('');
  const [isEmailInvalid, setisEmailInvalid] = useState(false);
  const navigator = useNavigation();

  React.useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);

  const onSubmitHandler = async () => {
    getValue(email);
    onClose();
  };
  const onchangeHandlerNumber = text => {
    let errorMessage = validate(text, field.validations);
    if (!errorMessage) {
      setEmail(text);
      setisEmailInvalid(false);
    } else {
      setisEmailInvalid(true);
    }
  };

  return (
    <View style={style.mainContainer}>
      <TouchableOpacity
        onPress={() => {
          onClose();
        }}>
        <Text style={style.crossSection}>✖</Text>
      </TouchableOpacity>
      <View style={style.headerContainer}>
        <Text style={style.headerText}>{'Verify Email'}</Text>
      </View>
      <View style={{width: '98%', marginBottom: '30%'}}>
        <InputText
          field={field}
          placeholder={field.attributes.placeholder}
          keyboardType={field.attributes.keyboardType}
          title={field.label}
          getValue={value => {
            onchangeHandlerNumber(value['Email Address']);
          }}
        />
      </View>
      <ButtonsCheckout
        title={'Save'}
        disabled={isEmailInvalid || !email}
        onPress={() => {
          onSubmitHandler();
        }}
      />
    </View>
  );
};

export default VerifyEmailScreen;
