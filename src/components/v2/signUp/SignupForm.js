import React, { useMemo, useState } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import createStyles from './style';
import Strings from '../../../utilities/Strings';
import {useForm} from '../../../hooks/use-form.hook';
import {form} from './SignupJson';
import Field from '../../../form/Field';
import {callAPI} from '../quetionContainer/api/quetionApiCall';
import {My_CREATE_PROFILE_Url} from '../../../utilities/Url';
import {useNavigation} from '@react-navigation/native';
import StorageUtils from '../../../utilities/StorageUtils';
import Loader from '../../../common/v2/loader/Loader';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../utilities/keys/RouteKeys';

const SignupForm = ({ route, props }) => {
  const style = useMemo(() => createStyles(), []);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const {state, handleChange, handleSubmit} = useForm(form);
  const [isServerError, setIsServerError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigator = useNavigation();

  const handleContinueButton = async state => {
    setLoading(true);
    setIsServerError(false);
    setIsSuccess(false);
    try {
      const payload = {};
      state.map(item => {
        const {fieldId: key, value} = item;
        payload[key] = value;
      });
      // Try to get userId from USER_ID storage, fallback to USER_CREDENTIAL
      let userId = StorageUtils.getDataFromStorage(StorageKeys.USER_ID);
      console.log('SignupForm: USER_ID from storage:', userId);

      // Validate userId is not an invalid placeholder value
      const isInvalidUserId = id => !id || id === 'myaccount' || id === 'user';

      if (isInvalidUserId(userId)) {
        const userCredential = StorageUtils.getDataFromStorage(
          StorageKeys.USER_CREDENTIAL,
        );
        // Check for valid userId in credential (exclude invalid values like 'myaccount')
        const credentialUserId = userCredential?.userId || userCredential?.id;
        const validCredentialSub =
          userCredential?.sub && !isInvalidUserId(userCredential.sub)
            ? userCredential.sub
            : null;
        userId = credentialUserId || validCredentialSub;
      }

      if (!isInvalidUserId(userId)) {
        payload.userId = userId;
        console.log('SignupForm: Using userId:', userId);
      } else {
        console.error(
          'SignupForm: No valid userId found! Backend OTP API needs to return a real userId.',
        );
        console.error('SignupForm: Current userId value is invalid:', userId);
        setErrorMessage(
          'Unable to complete signup. Please try logging in again.',
        );
        setLoading(false);
        return;
      }
      const res = await callAPI('PUT', My_CREATE_PROFILE_Url, payload, false);
      if(res?.data){
          setIsSuccess(true);
          StorageUtils.saveDataToStorage(
            StorageKeys.IS_LOGEDIN,
            { number: route?.params?.mobileNumber }
          );
          navigator.navigate(RouteKeys.PB_TABS);
      }
    } catch (error) {
      setIsServerError(true);
      setErrorMessage(
        error?.response?.data?.message || 'Something Went Wrong default Msg',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <Loader />}
      {state.map((field, index) => {
        return (
          <Field
            key={index}
            {...field}
            onChange={handleChange(field.fieldId)}
          />
        );
      })}
      {errorMessage && (
        <Text style={{fontSize: 14, color: 'red'}}>{errorMessage}</Text>
      )}
      <TouchableOpacity
        style={style.bottomContinueButton}
        onPress={handleSubmit(handleContinueButton)}>
        <Text style={style.buttonText}>{Strings.CONTINUE}</Text>
      </TouchableOpacity>
    </>
  );
};
export default SignupForm;
